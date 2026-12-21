import { Link, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities.js';
import Teams from './components/Teams.js';
import Leaderboard from './components/Leaderboard.js';
import Workouts from './components/Workouts.js';
import { Icon } from './components/Icon.js';

const navigation = [
  { to: '/activities', label: 'Activities', icon: 'activity' as const },
  { to: '/teams', label: 'Teams', icon: 'team' as const },
  { to: '/leaderboard', label: 'Leaderboard', icon: 'trophy' as const },
  { to: '/workouts', label: 'Workouts', icon: 'bolt' as const },
];

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="app-container topbar-inner">
          <Link className="brand" to="/activities" aria-label="OctoFit Tracker home">
            <span className="brand-mark"><Icon name="octopus" /></span>
            <span className="brand-name">OctoFit<span>TRACKER</span></span>
          </Link>
          <nav aria-label="OctoFit sections" className="main-nav">
            {navigation.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <Icon name={icon} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <Link className="topbar-cta" to="/workouts">
            Find your next move <Icon name="arrow" />
          </Link>
        </div>
      </header>

      <div className="app-container">
        <section className="hero-banner" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> SCHOOL FITNESS LEAGUE</span>
            <h1 id="hero-heading">Move more.<br /><span>Grow together.</span></h1>
            <p>Every activity brings your team closer to its next big win.</p>
            <Link className="hero-link" to="/leaderboard">See the leaderboard <Icon name="arrow" /></Link>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="hero-orbit orbit-one" />
            <span className="hero-orbit orbit-two" />
            <span className="hero-orbit orbit-three" />
            <span className="hero-spark spark-one">✦</span>
            <span className="hero-spark spark-two">✧</span>
            <span className="hero-sticker"><Icon name="bolt" /><span>LET'S<br />MOVE</span></span>
          </div>
          <span className="hero-decoration" aria-hidden="true">OCTOFIT</span>
        </section>

        <main className="dashboard-main">
          <div className="section-heading">
            <div>
              <span className="section-kicker">YOUR DASHBOARD</span>
              <h2>Find your pace</h2>
            </div>
            <p>Small steps, strong teams, and a whole lot of school spirit.</p>
          </div>
          <Routes>
            <Route path="/" element={<Navigate to="/activities" replace />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/workouts" element={<Workouts />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <span><span className="footer-dot" /> Better together, one move at a time.</span>
          <span>OCTOFIT TRACKER</span>
        </footer>
      </div>
    </div>
  );
}
