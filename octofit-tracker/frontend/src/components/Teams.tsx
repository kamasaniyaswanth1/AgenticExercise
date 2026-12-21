import { useApiData } from '../api/useApiData.js';
import { getJson } from '../api/client.js';

type Team = { _id?: string; name: string; mascot: string; members: unknown[] };
type TeamsResponse = { teams: Team[] };

export default function Teams() {
  const { data, error, loading } = useApiData<TeamsResponse>('/api/teams', getJson<TeamsResponse>);
  const teams = data?.teams ?? [];

  return (
    <section aria-labelledby="teams-heading">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">ONE SCHOOL, MANY SQUADS</span>
          <h2 id="teams-heading">Meet the teams</h2>
          <p>Different colors, one shared love of moving.</p>
        </div>
        {!loading && !error && <span className="live-pill"><span /> {teams.length} teams</span>}
      </div>
      {loading && <p className="state-message" role="status">Loading teams...</p>}
      {error && <p className="state-message error-message" role="alert">Unable to load teams: {error}</p>}
      {!loading && !error && teams.length === 0 && (
        <p className="state-message">No teams yet. Your school squads will appear here when they're ready.</p>
      )}
      {!loading && !error && teams.length > 0 && (
        <div className="team-grid">
          {teams.map((team, index) => {
            const members = team.members ?? [];
            return (
              <article className={`team-card team-color-${index % 4}`} key={team._id ?? team.name}>
                <div className="team-card-art">
                  <span className="team-avatar" aria-hidden="true">{(team.mascot || team.name).slice(0, 1)}</span>
                  <span className="team-card-number">SQUAD {String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="team-card-content">
                  <span className="team-mascot">{team.mascot || 'Team spirit'}</span>
                  <h3>{team.name}</h3>
                  <div className="team-card-footer">
                    <span><span className="member-dot" /> {members.length} {members.length === 1 ? 'member' : 'members'}</span>
                    <span className="team-arrow" aria-hidden="true">↗</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
