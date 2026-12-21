import { useApiData } from '../api/useApiData.js';
import { getJson } from '../api/client.js';
import { Icon } from './Icon.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };
type LeaderboardResponse = { leaderboard: LeaderboardEntry[] };

export default function Leaderboard() {
  const { data, error, loading } = useApiData<LeaderboardResponse>('/api/leaderboard', getJson<LeaderboardResponse>);
  const leaderboard = data?.leaderboard ?? [];
  const highestScore = Math.max(...leaderboard.map(({ totalPoints }) => totalPoints), 0);
  const leader = leaderboard[0];

  return (
    <section aria-labelledby="leaderboard-heading">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">FRIENDLY COMPETITION</span>
          <h2 id="leaderboard-heading">The leaderboard</h2>
          <p>Cheer on every team as they climb the ranks.</p>
        </div>
        {!loading && !error && <span className="live-pill"><span /> Season standings</span>}
      </div>
      {loading && <p className="state-message" role="status">Loading leaderboard...</p>}
      {error && <p className="state-message error-message" role="alert">Unable to load leaderboard: {error}</p>}
      {!loading && !error && leaderboard.length === 0 && (
        <p className="state-message">No leaderboard rankings yet. Points will appear as activities are recorded.</p>
      )}
      {!loading && !error && leaderboard.length > 0 && (
        <>
          <div className="leader-highlight">
            <div className="leader-medal"><Icon name="trophy" /></div>
            <div className="leader-copy">
              <span>TEAM TO BEAT</span>
              <h3>{leader?.teamName}</h3>
              <p>Leading the way in this season's standings</p>
            </div>
            <div className="leader-score"><strong>#{leader?.rank}</strong><span>IN THE LEAGUE</span></div>
          </div>
          <div className="content-panel standings-panel">
            <div className="panel-heading">
              <div><h3>Team standings</h3><p>Ranked by total activity points</p></div>
              <span className="panel-tag">{leaderboard.length} TEAMS</span>
            </div>
            <div className="standings-list">
              {leaderboard.map((entry) => (
                <article className={`standing-item${entry.rank <= 3 ? ` rank-${entry.rank}` : ''}`} key={entry.teamName}>
                  <span className="rank-number">{String(entry.rank).padStart(2, '0')}</span>
                  <div className="standing-team">
                    <div className="standing-team-label"><h4>{entry.teamName}</h4>{entry.rank === 1 && <span className="champion-badge">TOP TEAM</span>}</div>
                    <div
                      className="score-track"
                      role="img"
                      aria-label={`${entry.teamName}: ${entry.totalPoints} points, ${highestScore > 0 ? Math.round(entry.totalPoints / highestScore * 100) : 0}% of the leading score`}
                    >
                      <span style={{ width: `${highestScore > 0 ? entry.totalPoints / highestScore * 100 : 0}%` }} />
                    </div>
                  </div>
                  <div className="standing-score"><strong>{entry.totalPoints.toLocaleString()}</strong><span>points</span></div>
                </article>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
