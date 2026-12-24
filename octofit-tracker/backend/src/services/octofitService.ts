import { Activity, Team, User, Workout } from '../models/index.js';

type ActivityInput = {
  userId: string;
  teamId: string;
  type: string;
  minutes: number;
};

type TeamInput = {
  name: string;
  mascot: string;
  members?: string[];
};

function httpError(message: string, status: number) {
  return Object.assign(new Error(message), { status });
}

function isRecord(input: unknown): input is Record<string, unknown> {
  return typeof input === 'object' && input !== null && !Array.isArray(input);
}

function isObjectId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-f\d]{24}$/i.test(value);
}

function isActivityInput(input: unknown): input is ActivityInput {
  return isRecord(input)
    && isObjectId(input.userId)
    && isObjectId(input.teamId)
    && typeof input.type === 'string'
    && input.type.trim().length > 0
    && typeof input.minutes === 'number'
    && Number.isFinite(input.minutes)
    && input.minutes > 0;
}

function isTeamInput(input: unknown): input is TeamInput {
  return isRecord(input)
    && typeof input.name === 'string'
    && input.name.trim().length > 0
    && typeof input.mascot === 'string'
    && input.mascot.trim().length > 0
    && (input.members === undefined || (Array.isArray(input.members) && input.members.every(isObjectId)));
}

export async function listActivities() {
  return Activity.find().sort({ occurredAt: -1 }).lean();
}

export async function createActivity(input: unknown) {
  if (!isActivityInput(input)) {
    throw httpError('Provide valid userId, teamId, type, and positive minutes', 400);
  }
  const [user, team] = await Promise.all([
    User.findById(input.userId).select('_id').lean(),
    Team.findById(input.teamId).select('_id').lean(),
  ]);
  if (!user || !team) throw httpError('The selected user or team does not exist', 404);

  return Activity.create({
    user: user._id,
    team: team._id,
    type: input.type.trim(),
    minutes: input.minutes,
    points: input.minutes,
    occurredAt: new Date(),
  });
}

export async function listTeams() {
  return Team.find().lean();
}

export async function createTeam(input: unknown) {
  if (!isTeamInput(input)) {
    throw httpError('Provide a team name, mascot, and valid member IDs', 400);
  }

  const memberIds = input.members?.map((id) => id.toLowerCase());
  if (memberIds?.length) {
    const membersFound = await User.countDocuments({ _id: { $in: memberIds } });
    if (membersFound !== new Set(memberIds).size) {
      throw httpError('One or more selected team members do not exist', 404);
    }
  }
  return Team.create({ name: input.name.trim(), mascot: input.mascot.trim(), members: memberIds });
}

export async function getLeaderboard() {
  const [teams, pointTotals] = await Promise.all([
    Team.find().select('name').lean(),
    Activity.aggregate<{ _id: string; totalPoints: number }>([
      { $group: { _id: '$team', totalPoints: { $sum: '$points' } } },
    ]),
  ]);
  const totalsByTeam = new Map(pointTotals.map(({ _id, totalPoints }) => [String(_id), totalPoints]));
  return teams
    .map((team) => ({ teamName: team.name, totalPoints: totalsByTeam.get(String(team._id)) ?? 0 }))
    .sort((left, right) => right.totalPoints - left.totalPoints || left.teamName.localeCompare(right.teamName))
    .map((team, index) => ({ ...team, rank: index + 1 }));
}

function focusForActivity(type: string) {
  const normalizedType = type.toLowerCase();
  if (/run|walk|cycle|bike|swim|cardio/.test(normalizedType)) return 'endurance';
  if (/strength|weight|resistance/.test(normalizedType)) return 'strength';
  if (/yoga|stretch|mobility/.test(normalizedType)) return 'mobility';
  return undefined;
}

export async function suggestWorkouts(userEmail: string) {
  const user = await User.findOne({ email: userEmail.toLowerCase() }).lean();
  if (!user) throw httpError('No user was found for that email address', 404);

  const [recentActivity, workouts] = await Promise.all([
    Activity.findOne({ user: user._id }).sort({ occurredAt: -1 }).select('type').lean(),
    Workout.find().lean(),
  ]);
  const activityFocus = recentActivity ? focusForActivity(recentActivity.type) : undefined;
  const goalFocus = user.fitnessGoal.toLowerCase();
  const preferredFocus = activityFocus && workouts.some((workout) => workout.focus.toLowerCase() === activityFocus)
    ? activityFocus
    : goalFocus;
  const reason = activityFocus === preferredFocus
    ? `Recommended based on your recent ${recentActivity?.type} activity.`
    : `Recommended to support your ${user.fitnessGoal} fitness goal.`;
  return workouts
    .map((workout) => ({ ...workout, reason, matchesFocus: workout.focus.toLowerCase() === preferredFocus }))
    .sort((left, right) => Number(right.matchesFocus) - Number(left.matchesFocus) || left.title.localeCompare(right.title))
    .map(({ matchesFocus: _matchesFocus, ...workout }) => workout);
}

export { User };
