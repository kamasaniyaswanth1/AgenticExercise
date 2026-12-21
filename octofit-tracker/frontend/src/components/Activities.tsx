import { useApiData } from '../api/useApiData.js';
import { getJson } from '../api/client.js';
import { Icon } from './Icon.js';

type Activity = {
  _id?: string;
  type: string;
  minutes: number;
  points: number;
  occurredAt?: string;
};

type ActivitiesResponse = { activities: Activity[] };

export default function Activities() {
  const { data, error, loading } = useApiData<ActivitiesResponse>('/api/activities', getJson<ActivitiesResponse>);
  const activities = data?.activities ?? [];
  const totalMinutes = activities.reduce((total, activity) => total + activity.minutes, 0);
  const totalPoints = activities.reduce((total, activity) => total + activity.points, 0);

  return (
    <section aria-labelledby="activities-heading">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">KEEP YOUR MOMENTUM</span>
          <h2 id="activities-heading">Activities</h2>
          <p>Every lap, stretch, and step adds up.</p>
        </div>
        {!loading && !error && <span className="live-pill"><span /> {activities.length} {activities.length === 1 ? 'entry' : 'entries'}</span>}
      </div>
      {loading && <p className="state-message" role="status">Loading activities...</p>}
      {error && <p className="state-message error-message" role="alert">Unable to load activities: {error}</p>}
      {!loading && !error && activities.length === 0 && (
        <p className="state-message">No activities yet. Once your team gets moving, the highlights will show up here.</p>
      )}
      {!loading && !error && activities.length > 0 && (
        <>
          <div className="metric-grid">
            <article className="metric-card metric-lime">
              <span className="metric-icon"><Icon name="activity" /></span>
              <span className="metric-label">Activities logged</span>
              <strong>{activities.length}</strong>
              <span className="metric-caption">Great work showing up</span>
            </article>
            <article className="metric-card metric-lilac">
              <span className="metric-icon"><Icon name="clock" /></span>
              <span className="metric-label">Active minutes</span>
              <strong>{totalMinutes.toLocaleString()}</strong>
              <span className="metric-caption">Time well spent</span>
            </article>
            <article className="metric-card metric-peach">
              <span className="metric-icon"><Icon name="sparkle" /></span>
              <span className="metric-label">Points earned</span>
              <strong>{totalPoints.toLocaleString()}</strong>
              <span className="metric-caption">Every minute counts</span>
            </article>
          </div>
          <div className="content-panel activity-panel">
            <div className="panel-heading">
              <div><h3>Recent movement</h3><p>Your team's latest activity</p></div>
              <span className="panel-tag">LATEST</span>
            </div>
            <div className="activity-list">
              {activities.map((activity) => (
                <article className="activity-item" key={activity._id ?? `${activity.type}-${activity.occurredAt}`}>
                  <span className="activity-marker"><Icon name="activity" /></span>
                  <div className="activity-description">
                    <h4>{activity.type}</h4>
                    <p>{activity.occurredAt ? new Date(activity.occurredAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Recently recorded'}</p>
                  </div>
                  <span className="activity-minutes">{activity.minutes}<small> min</small></span>
                  <span className="activity-points">+{activity.points} pts</span>
                </article>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
