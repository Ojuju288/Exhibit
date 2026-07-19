import { useMemo, useState } from 'react';
import styles from './Following.module.css';

const DESIGNERS = [
  {
    id: 1, name: 'Amara Odu', role: 'Interior · Lagos', initial: 'A',
    works: 34, followers: '12.4k', following: true,
    thumbs: [
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=200&auto=format&fit=crop',
    ],
  },
  {
    id: 2, name: 'Kenji Sato', role: 'Product · Osaka', initial: 'K',
    works: 21, followers: '8.1k', following: true,
    thumbs: [
      'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=200&auto=format&fit=crop',
    ],
  },
  {
    id: 3, name: 'Priya Nair', role: 'Type · Bengaluru', initial: 'P',
    works: 48, followers: '19.6k', following: true,
    thumbs: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?q=80&w=200&auto=format&fit=crop',
    ],
  },
  {
    id: 4, name: 'Tomás Vega', role: 'Architecture · Lisbon', initial: 'T',
    works: 16, followers: '5.9k', following: false,
    thumbs: [
      'https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=200&auto=format&fit=crop',
    ],
  },
  {
    id: 5, name: 'Elin Björk', role: 'Branding · Malmö', initial: 'E',
    works: 29, followers: '14.2k', following: true,
    thumbs: [
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=200&auto=format&fit=crop',
    ],
  },
  {
    id: 6, name: 'Noah Bright', role: 'Motion · Toronto', initial: 'N',
    works: 12, followers: '3.4k', following: false,
    thumbs: [
      'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=200&auto=format&fit=crop',
    ],
  },
];

const ACTIVITY = [
  { who: 'Amara Odu', initial: 'A', text: <>uploaded a new project, <b>“Marble &amp; Low Light.”</b></>, time: '2 hours ago' },
  { who: 'Priya Nair', initial: 'P', text: <>placed <b>2nd</b> in <b>Studio Wayfinding System.</b></>, time: '5 hours ago' },
  { who: 'Kenji Sato', initial: 'K', text: <>started following <b>Elin Björk.</b></>, time: 'Yesterday' },
  { who: 'Elin Björk', initial: 'E', text: <>added 4 new pieces to <b>“Vintner&rsquo;s Mark.”</b></>, time: 'Yesterday' },
  { who: 'Amara Odu', initial: 'A', text: <>was featured in <b>Curator&rsquo;s Pick.</b></>, time: '2 days ago' },
  { who: 'Priya Nair', initial: 'P', text: <>replied to a comment on <b>“Serif for Signage.”</b></>, time: '3 days ago' },
];

export default function Following() {
  const [query, setQuery] = useState('');
  const [followState, setFollowState] = useState(
    Object.fromEntries(DESIGNERS.map((d) => [d.id, d.following]))
  );

  const toggleFollow = (id) => {
    setFollowState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const results = useMemo(() => {
    if (query.trim() === '') return DESIGNERS;
    return DESIGNERS.filter(
      (d) =>
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.role.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const followingCount = Object.values(followState).filter(Boolean).length;

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div>
          <h1>
            People you <em>follow</em>
          </h1>
          <p className={styles.sub}>{followingCount} studios · updated as they publish</p>
        </div>

        <div className={styles.search}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search people you follow…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </header>

      <div className={styles.cols}>
        {/* DESIGNER GRID */}
        <div className={styles.grid}>
          {results.map((d) => {
            const isFollowing = followState[d.id];
            return (
              <article className={styles.card} key={d.id}>
                <div className={styles.cardTop}>
                  <div className={styles.avatar}>{d.initial}</div>
                  <div className={styles.who}>
                    <h3>{d.name}</h3>
                    <p>{d.role}</p>
                  </div>
                  <button
                    type="button"
                    className={`${styles.followBtn} ${isFollowing ? styles.following : ''}`}
                    onClick={() => toggleFollow(d.id)}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>

                <div className={styles.thumbRow}>
                  {d.thumbs.map((t, i) => (
                    <div key={i} className={styles.thumb} style={{ backgroundImage: `url('${t}')` }} />
                  ))}
                </div>

                <div className={styles.stats}>
                  <span><b>{d.works}</b> works</span>
                  <span><b>{d.followers}</b> followers</span>
                </div>
              </article>
            );
          })}

          {results.length === 0 && (
            <div className={styles.empty}>No one matches “{query}.”</div>
          )}
        </div>

        {/* ACTIVITY FEED */}
        <div className={styles.panel}>
          <h2>Recent activity</h2>
          {ACTIVITY.map((a, i) => (
            <div className={styles.activity} key={i}>
              <div className={styles.miniAvatar}>{a.initial}</div>
              <p>
                <b>{a.who}</b> {a.text}
                <time>{a.time}</time>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}