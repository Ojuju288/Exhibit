import { useMemo, useState } from 'react';
import styles from './Jobs.module.css';

const JOBS = [
  { id: 1, title: 'Senior Product Designer', studio: 'Vantage Studio', initial: 'V', location: 'New York, US', mode: 'Hybrid', role: 'Product', salary: '$120k–150k', posted: '2 days ago' },
  { id: 2, title: 'Brand Designer', studio: 'Marrow & Co.', initial: 'M', location: 'Remote', mode: 'Remote', role: 'Branding', salary: '$85k–105k', posted: '5 days ago' },
  { id: 3, title: 'UI/UX Designer', studio: 'Currents Collective', initial: 'C', location: 'Berlin, DE', mode: 'On-site', role: 'UI/UX', salary: '€65k–80k', posted: '1 day ago' },
  { id: 4, title: 'Motion Designer', studio: 'Kestrel Films', initial: 'K', location: 'Remote', mode: 'Remote', role: 'Motion', salary: '$90k–115k', posted: '1 week ago' },
  { id: 5, title: 'Illustrator, Editorial', studio: 'Fieldnote Press', initial: 'F', location: 'Toronto, CA', mode: 'Hybrid', role: 'Illustration', salary: 'CA$70k–88k', posted: '3 days ago' },
  { id: 6, title: 'Architectural Designer', studio: 'Loam Studio', initial: 'L', location: 'Lisbon, PT', mode: 'On-site', role: 'Architecture', salary: '€48k–60k', posted: '4 days ago' },
  { id: 7, title: 'Product Designer, Growth', studio: 'Ferra Labs', initial: 'F', location: 'Remote', mode: 'Remote', role: 'Product', salary: '$110k–135k', posted: '6 hours ago' },
  { id: 8, title: 'Junior Brand Designer', studio: 'Sable & Ash', initial: 'S', location: 'Lagos, NG', mode: 'On-site', role: 'Branding', salary: '\u20a68m–12m', posted: '2 weeks ago' },
];

const ROLES = ['All roles', 'Product', 'UI/UX', 'Branding', 'Motion', 'Illustration', 'Architecture'];
const MODES = ['Any', 'Remote', 'Hybrid', 'On-site'];

const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected'];

export default function Jobs() {
  const [tab, setTab] = useState('browse');
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('All roles');
  const [mode, setMode] = useState('Any');

  // applications: { [jobId]: status }
  const [applications, setApplications] = useState({});

  const results = useMemo(() => {
    return JOBS.filter((j) => {
      const matchesRole = role === 'All roles' || j.role === role;
      const matchesMode = mode === 'Any' || j.mode === mode;
      const matchesQuery =
        query.trim() === '' ||
        j.title.toLowerCase().includes(query.toLowerCase()) ||
        j.studio.toLowerCase().includes(query.toLowerCase());
      return matchesRole && matchesMode && matchesQuery;
    });
  }, [query, role, mode]);

  function apply(id) {
    setApplications((prev) => ({ ...prev, [id]: 'Applied' }));
  }

  function withdraw(id) {
    setApplications((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function setStatus(id, status) {
    setApplications((prev) => ({ ...prev, [id]: status }));
  }

  const appliedJobs = JOBS.filter((j) => applications[j.id]);

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div>
          <h1>
            Studios <em>hiring</em>
          </h1>
          <p className={styles.sub}>
            {tab === 'browse'
              ? `${results.length} open roles`
              : `${appliedJobs.length} application${appliedJobs.length === 1 ? '' : 's'} tracked`}
          </p>
        </div>

        <div className={styles.tabs}>
          <button
            type="button"
            className={`${styles.tab} ${tab === 'browse' ? styles.tabActive : ''}`}
            onClick={() => setTab('browse')}
          >
            Browse
          </button>
          <button
            type="button"
            className={`${styles.tab} ${tab === 'applications' ? styles.tabActive : ''}`}
            onClick={() => setTab('applications')}
          >
            My applications
            {appliedJobs.length > 0 && <span className={styles.tabCount}>{appliedJobs.length}</span>}
          </button>
        </div>
      </header>

      {tab === 'browse' ? (
        <>
          <div className={styles.filters}>
            <div className={styles.search}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder="Search roles or studios…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <select className={styles.select} value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>

            <div className={styles.modeGroup}>
              {MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`${styles.modeChip} ${mode === m ? styles.modeChipActive : ''}`}
                  onClick={() => setMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {results.length === 0 ? (
            <div className={styles.empty}>No roles match your filters right now.</div>
          ) : (
            <div className={styles.list}>
              {results.map((j) => {
                const applied = applications[j.id];
                return (
                  <article className={styles.row} key={j.id}>
                    <div className={styles.logo}>{j.initial}</div>
                    <div className={styles.info}>
                      <h3>{j.title}</h3>
                      <p className={styles.studio}>{j.studio} · {j.location}</p>
                      <div className={styles.tags}>
                        <span className={styles.tag}>{j.role}</span>
                        <span className={styles.tag}>{j.mode}</span>
                        <span className={styles.tagMuted}>{j.posted}</span>
                      </div>
                    </div>
                    <div className={styles.right}>
                      <div className={styles.salary}>{j.salary}</div>
                      <button
                        type="button"
                        className={`${styles.applyBtn} ${applied ? styles.applied : ''}`}
                        onClick={() => (applied ? withdraw(j.id) : apply(j.id))}
                      >
                        {applied ? 'Applied ✓' : 'Apply'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      ) : (
        <>
          {appliedJobs.length === 0 ? (
            <div className={styles.empty}>
              You haven&rsquo;t applied to anything yet — browse open roles and apply to start tracking them here.
            </div>
          ) : (
            <div className={styles.list}>
              {appliedJobs.map((j) => (
                <article className={styles.row} key={j.id}>
                  <div className={styles.logo}>{j.initial}</div>
                  <div className={styles.info}>
                    <h3>{j.title}</h3>
                    <p className={styles.studio}>{j.studio} · {j.location}</p>
                  </div>
                  <div className={styles.right}>
                    <select
                      className={`${styles.statusSelect} ${styles['status_' + applications[j.id]]}`}
                      value={applications[j.id]}
                      onChange={(e) => setStatus(j.id, e.target.value)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button type="button" className={styles.withdrawBtn} onClick={() => withdraw(j.id)}>
                      Withdraw
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}