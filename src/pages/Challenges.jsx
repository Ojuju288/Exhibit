import { useMemo, useState } from 'react';
import styles from './Challenges.module.css';

const CHALLENGES = [
  {
    id: 1,
    title: 'Reimagine the Transit Pass',
    sponsor: 'City of Toronto Transit Authority',
    category: 'Product',
    prize: '$4,000',
    deadline: 'Closes in 3 days',
    entries: 214,
    cover: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=1200&auto=format&fit=crop',
    brief:
      "Millions of riders touch this card every day and never think about it once — that's the goal. Design a transit pass system (physical card + companion app screen) that feels effortless for daily commuters while remaining legible and durable enough to survive years of pocket wear. Consider accessibility, multilingual signage, and how the design communicates fare tiers at a glance.",
    prizeBreakdown: [
      { place: '1st place', amount: '$2,500' },
      { place: '2nd place', amount: '$1,000' },
      { place: '3rd place', amount: '$500' },
    ],
    submissions: [
      { id: 1, title: 'Transit, Simplified', by: 'Yuki Tanabe', likes: 421, img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=500&auto=format&fit=crop' },
      { id: 2, title: 'One Tap Fare', by: 'Rowan Achebe', likes: 388, img: 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?q=80&w=500&auto=format&fit=crop' },
      { id: 3, title: 'Grid Line Pass', by: 'Mira Voss', likes: 302, img: 'https://images.unsplash.com/photo-1544207240-5372cee133f5?q=80&w=500&auto=format&fit=crop' },
      { id: 4, title: 'Commuter Card v2', by: 'Priya Anand', likes: 276, img: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=500&auto=format&fit=crop' },
    ],
  },
  {
    id: 2,
    title: 'A Typeface for Small Print',
    sponsor: 'Ferra Type Foundry',
    category: 'Type',
    prize: '$2,500',
    deadline: 'Closes in 5 days',
    entries: 96,
    cover: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop',
    brief:
      'Ingredient labels, legal disclaimers, footnotes — the type nobody reads until they have to. Design a typeface family optimized for legibility at 6–7pt on both matte packaging and glossy screens. Bonus points for a condensed variant that holds up under tight column widths.',
    prizeBreakdown: [
      { place: '1st place', amount: '$1,500' },
      { place: '2nd place', amount: '$700' },
      { place: '3rd place', amount: '$300' },
    ],
    submissions: [
      { id: 1, title: 'Micra Sans', by: 'Theo Bellweather', likes: 190, img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=500&auto=format&fit=crop' },
      { id: 2, title: 'Fine Print Serif', by: 'Elin Cross', likes: 155, img: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?q=80&w=500&auto=format&fit=crop' },
      { id: 3, title: 'Legible No. 9', by: 'Ben Okri Adeyemi', likes: 141, img: 'https://images.unsplash.com/photo-1499892477393-f675706cbe6e?q=80&w=500&auto=format&fit=crop' },
    ],
  },
  {
    id: 3,
    title: 'Studio Wayfinding System',
    sponsor: 'Loam Architecture Collective',
    category: 'Environmental',
    prize: '$3,200',
    deadline: 'Closes in 9 days',
    entries: 58,
    cover: 'https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=1200&auto=format&fit=crop',
    brief:
      'A four-floor creative campus with no consistent signage. Design a modular wayfinding system — floor directories, room numbering, and exterior signage — that works across concrete, glass, and timber surfaces without looking bolted-on.',
    prizeBreakdown: [
      { place: '1st place', amount: '$2,000' },
      { place: '2nd place', amount: '$800' },
      { place: '3rd place', amount: '$400' },
    ],
    submissions: [
      { id: 1, title: 'Marrow Wayfinding', by: 'Tomás Vega', likes: 88, img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=500&auto=format&fit=crop' },
      { id: 2, title: 'Concrete & Copper', by: 'Amara Odu', likes: 76, img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=500&auto=format&fit=crop' },
    ],
  },
  {
    id: 4,
    title: 'Kinetic Logo for a Weather App',
    sponsor: 'Kestrel Films',
    category: 'Motion',
    prize: '$1,800',
    deadline: 'Closes in 12 days',
    entries: 41,
    cover: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop',
    brief:
      "Design a 2–4 second animated logo lockup for a weather app that shifts subtly based on real conditions — sun, rain, wind — without feeling gimmicky. Deliver as Lottie or MP4, static lockup included for app icon use.",
    prizeBreakdown: [
      { place: '1st place', amount: '$1,200' },
      { place: '2nd place', amount: '$600' },
    ],
    submissions: [
      { id: 1, title: 'Drift', by: 'Noah Bright', likes: 64, img: 'https://images.unsplash.com/photo-1601134991065-a7b64a9d6c2c?q=80&w=500&auto=format&fit=crop' },
    ],
  },
];

const CATEGORIES = ['All', 'Product', 'Type', 'Environmental', 'Motion'];

export default function Challenges() {
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(null);
  const [entered, setEntered] = useState(() => new Set());

  const list = useMemo(
    () => (category === 'All' ? CHALLENGES : CHALLENGES.filter((c) => c.category === category)),
    [category]
  );

  const open = CHALLENGES.find((c) => c.id === openId) || null;

  function toggleEnter(id) {
    setEntered((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  // ---------- DETAIL VIEW ----------
  if (open) {
    const isEntered = entered.has(open.id);
    return (
      <div className={styles.page}>
        <button type="button" className={styles.backBtn} onClick={() => setOpenId(null)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          All challenges
        </button>

        <section
          className={styles.hero}
          style={{ backgroundImage: `linear-gradient(180deg, rgba(10,10,12,0.1) 0%, rgba(10,10,12,0.9) 90%), url('${open.cover}')` }}
        >
          <span className={styles.heroTag}>{open.category}</span>
          <h1>{open.title}</h1>
          <p className={styles.heroSponsor}>Sponsored by {open.sponsor}</p>
        </section>

        <div className={styles.detailCols}>
          <div className={styles.briefCol}>
            <h2>The brief</h2>
            <p className={styles.briefText}>{open.brief}</p>

            <h2>Submissions <span className={styles.subCount}>({open.submissions.length})</span></h2>
            {open.submissions.length === 0 ? (
              <div className={styles.empty}>No entries yet — be the first.</div>
            ) : (
              <div className={styles.subGrid}>
                {open.submissions.map((s) => (
                  <article key={s.id} className={styles.subCard}>
                    <div className={styles.subThumb} style={{ backgroundImage: `url('${s.img}')` }} />
                    <div className={styles.subBody}>
                      <h4>{s.title}</h4>
                      <div className={styles.subMeta}>
                        <span>{s.by}</span>
                        <span className={styles.likes}>♥ {s.likes}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <aside className={styles.infoCol}>
            <div className={styles.infoPanel}>
              <div className={styles.infoRow}>
                <span>Deadline</span>
                <b>{open.deadline}</b>
              </div>
              <div className={styles.infoRow}>
                <span>Entries so far</span>
                <b>{open.entries}</b>
              </div>
              <div className={styles.infoRow}>
                <span>Total prize pool</span>
                <b className={styles.gold}>{open.prize}</b>
              </div>

              <div className={styles.breakdown}>
                {open.prizeBreakdown.map((p) => (
                  <div key={p.place} className={styles.breakdownRow}>
                    <span>{p.place}</span>
                    <span>{p.amount}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className={`${styles.enterBtn} ${isEntered ? styles.entered : ''}`}
                onClick={() => toggleEnter(open.id)}
              >
                {isEntered ? 'Entered ✓ — withdraw' : 'Enter this challenge'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ---------- GRID VIEW ----------
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div>
          <h1>
            Open <em>calls</em>
          </h1>
          <p className={styles.sub}>{list.length} challenges accepting entries</p>
        </div>
      </header>

      <div className={styles.chipRow}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`${styles.chip} ${category === c ? styles.chipActive : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {list.map((c) => (
          <article key={c.id} className={styles.card} onClick={() => setOpenId(c.id)}>
            <div className={styles.cardCover} style={{ backgroundImage: `url('${c.cover}')` }}>
              <span className={styles.cardTag}>{c.category}</span>
              {entered.has(c.id) && <span className={styles.enteredBadge}>Entered</span>}
            </div>
            <div className={styles.cardBody}>
              <h3>{c.title}</h3>
              <p className={styles.cardSponsor}>{c.sponsor}</p>
              <div className={styles.cardFoot}>
                <span className={styles.cardDeadline}>{c.deadline}</span>
                <span className={styles.cardPrize}>{c.prize}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}