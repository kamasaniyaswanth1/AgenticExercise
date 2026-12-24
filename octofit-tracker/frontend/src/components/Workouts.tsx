import { FormEvent, useState } from 'react';
import { useApiData } from '../api/useApiData.js';
import { getJson } from '../api/client.js';
import { Icon } from './Icon.js';

type Suggestion = { title: string; focus: string; minutes: number; difficulty: string; reason: string };
type SuggestionsResponse = { suggestions: Suggestion[] };

export default function Workouts() {
  const [email, setEmail] = useState('mona@example.com');
  const [requestedEmail, setRequestedEmail] = useState('mona@example.com');
  const { data, error, loading } = useApiData<SuggestionsResponse>(
    `/api/workouts/suggestions/${encodeURIComponent(requestedEmail)}`,
    getJson<SuggestionsResponse>,
  );
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRequestedEmail(email.trim());
  }

  return <section aria-labelledby="workouts-heading">
    <div className="page-title-row">
      <div>
        <span className="section-kicker">A LITTLE INSPIRATION</span>
        <h2 id="workouts-heading">Your next move</h2>
        <p>Personalized ideas to keep you feeling good and moving forward.</p>
      </div>
      {!loading && !error && <span className="live-pill"><span /> Made for you</span>}
    </div>
    <form className="workout-search content-panel" onSubmit={submit}>
      <div className="search-icon"><Icon name="sparkle" /></div>
      <div className="search-copy">
        <label htmlFor="workout-email">Who are we cheering on?</label>
        <span>Enter a member's email to find their workout ideas.</span>
      </div>
      <input id="workout-email" type="email" required placeholder="name@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
      <button className="primary-button" type="submit">Get ideas <Icon name="arrow" /></button>
    </form>
    {loading && <p className="state-message" role="status">Loading workout suggestions...</p>}
    {error && <p className="state-message error-message" role="alert">Unable to load workout suggestions: {error}</p>}
    {!loading && !error && data?.suggestions.length === 0 && (
      <p className="state-message">No workout suggestions are available yet. Try another member email.</p>
    )}
    {!loading && !error && Boolean(data?.suggestions.length) && (
      <div className="workout-grid">
        {data?.suggestions.map((suggestion, index) => (
          <article className={`workout-card workout-card-${index % 3}`} key={suggestion.title}>
            <div className="workout-card-top">
              <span className="workout-icon"><Icon name={index % 2 === 0 ? 'bolt' : 'activity'} /></span>
              <span className="workout-focus">{suggestion.focus || 'Your next challenge'}</span>
            </div>
            <h3>{suggestion.title}</h3>
            <p className="workout-reason">{suggestion.reason}</p>
            <div className="workout-card-footer">
              <span><Icon name="clock" /> {suggestion.minutes ? `${suggestion.minutes} min` : 'Anytime'}</span>
              <span className="difficulty-pill">{suggestion.difficulty || 'All levels'}</span>
            </div>
          </article>
        ))}
      </div>
    )}
  </section>;
}
