import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchCurrentUser } from '../api/auth';
import { CHALLENGES } from '../data/challenges';
import styles from './Dashboard.module.css';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

const ACTIVITY = [
  { text: <><b>Priya Nair</b> favorited your project <b>“Marble &amp; Low Light.”</b></>, time: '2 hours ago' },
  { text: <><b>Vantage Studio</b> invited you to apply for <b>Senior Product Designer.</b></>, time: '6 hours ago' },
  { text: <><b>Kenji Sato</b> started following you.</>, time: 'Yesterday' },
  { text: <>Your entry placed <b>2nd</b> in <b>Studio Wayfinding System.</b></>, time: '2 days ago' },
];

const STATS = [
  { num: '25,402', label: 'Designers on view' },
  { num: '1,180', label: 'New works this week' },
  { num: '43', label: 'Open calls / challenges' },
  { num: '98', label: 'Studios hiring' },
];

function resolveCoverImage(url) {
  if (!url) return null;
  return url.startsWith('http') ? url : `${API_ORIGIN}${url}`;
}

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  async function loadProjects() {
    try {
      const res = await fetch(`${API_URL}/projects?limit=6`);
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoadingProjects(false);
    }
  }

  useEffect(() => {
    loadProjects();

    fetchCurrentUser()
      .then(({ user }) => setCurrentUserId(user.id))
      .catch((err) => console.error('Failed to load current user:', err));
  }, []);

  async function handleDelete(projectId) {
    const confirmed = window.confirm('Delete this project? This can\'t be undone.');
    if (!confirmed) return;

    setDeletingId(projectId);

    try {
      const token = localStorage.getItem('exhibit_token');

      const res = await fetch(`${API_URL}/projects/${projectId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to delete project');
      }

      setProjects((prev) => prev.filter((p) => p.id !== projectId));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Something went wrong deleting this project.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className={styles.main}>
      {/* SPOTLIGHT HERO */}
      <section
        className={styles.spotlight}
        style={{ backgroundImage: "linear-gradient(180deg, rgba(10,10,12,0.15) 0%, rgba(10,10,12,0.85) 88%), url('https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1600&auto=format&fit=crop')" }}
      >
        <div className={styles.spotlightEyebrow}>Curator&rsquo;s Pick — Live</div>
        <div className={styles.placard}>
          <div>
            <h1>Structures that <em>breathe</em> light.</h1>
            <p className={styles.meta}>
              A floating pavilion series exploring the line between architecture and atmosphere
              — 12 designers, one shared brief. Now on view.
            </p>
          </div>
          <div className={styles.placardActions}>
            <button type="button" className={styles.btnPrimary}>View exhibit →</button>
          </div>
        </div>
      </section>

      <div className={styles.statStrip}>
        {STATS.map((s) => (
          <div className={styles.stat} key={s.label}>
            <div className={styles.num}>{s.num}</div>
            <div className={styles.lbl}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* TRENDING GALLERY */}
      <div className={styles.sectionHead}>
        <div className={styles.titles}>
          <h2>Trending in the gallery</h2>
          <span className={styles.sub}>Recently uploaded work</span>
        </div>
        <a className={styles.viewAll} href="#">View all →</a>
      </div>

      <div className={styles.gallery}>
        {loadingProjects && <div className={styles.emptyInline}>Loading…</div>}

        {!loadingProjects && projects.length === 0 && (
          <div className={styles.emptyInline}>No projects yet. Be the first to upload one.</div>
        )}

        {!loadingProjects && projects.map((p) => {
          const isOwner = currentUserId && p.designer?.userId === currentUserId;
          const coverImage = resolveCoverImage(p.coverImageUrl);

          return (
            <article className={styles.frame} key={p.id}>
              <div
                className={styles.art}
                style={{
                  backgroundImage: coverImage
                    ? `url('${coverImage}')`
                    : `url('https://images.unsplash.com/photo-1618221118493-9cfa1a38c2c0?q=80&w=600&auto=format&fit=crop')`,
                }}
              >
                <div className={styles.plate}>PORTFOLIO</div>

                {isOwner && (
                  <button
                    type="button"
                    className={styles.deleteBtn}
                    onClick={() => handleDelete(p.id)}
                    disabled={deletingId === p.id}
                    aria-label="Delete project"
                  >
                    {deletingId === p.id ? '…' : '✕'}
                  </button>
                )}
              </div>
              <div className={styles.cap}>
                <h3>{p.title}</h3>
                <div className={styles.by}>
                  <span>{p.designer?.displayName || 'Unknown designer'}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* CHALLENGES + ACTIVITY */}
      <div className={styles.cols}>
        <div className={styles.panel}>
          <h2>Open calls closing soon</h2>
          {CHALLENGES.map((c) => (
            <Link to={`/challenges/${c.slug}`} className={styles.challengeRow} key={c.idx}>
              <div className={styles.idx}>{c.idx}</div>
              <div className={styles.thumb} style={{ backgroundImage: `url('${c.img}')` }} />
              <div className={styles.info}>
                <h4>{c.title}</h4>
                <p>{c.meta}</p>
              </div>
              <div className={styles.prize}>
                {c.prize}
                <span>Prize pool</span>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.panel}>
          <h2>Recent activity</h2>
          {ACTIVITY.map((a, i) => (
            <div className={styles.activity} key={i}>
              <div className={styles.dot2} />
              <p>
                {a.text}
                <time>{a.time}</time>
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}