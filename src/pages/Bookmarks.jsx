import { useMemo, useState } from 'react';
import styles from './Bookmarks.module.css';

const INITIAL_BOOKMARKS = [
  { id: 1, title: 'Marble & Low Light', by: 'Amara Odu', cat: 'Interior', saved: 'Saved 2 days ago', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=500&auto=format&fit=crop' },
  { id: 2, title: 'Ceramics No. 04', by: 'Kenji Sato', cat: 'Product', saved: 'Saved 2 days ago', img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=500&auto=format&fit=crop' },
  { id: 3, title: 'Serif for Signage', by: 'Priya Nair', cat: 'Type', saved: 'Saved 3 days ago', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=500&auto=format&fit=crop' },
  { id: 4, title: 'Concrete Courtyard', by: 'Tomás Vega', cat: 'Architecture', saved: 'Saved 4 days ago', img: 'https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=500&auto=format&fit=crop' },
  { id: 5, title: "Vintner's Mark", by: 'Elin Björk', cat: 'Branding', saved: 'Saved 5 days ago', img: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=500&auto=format&fit=crop' },
  { id: 6, title: 'Glass in Transit', by: 'Noah Bright', cat: 'Motion', saved: 'Saved 1 week ago', img: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?q=80&w=500&auto=format&fit=crop' },
  { id: 7, title: 'Reimagine the Transit Pass', by: 'Yuki Tanabe', cat: 'Product', saved: 'Saved 1 week ago', img: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=500&auto=format&fit=crop' },
  { id: 8, title: 'Studio Wayfinding System', by: 'Rowan Achebe', cat: 'Architecture', saved: '2 weeks ago', img: 'https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=500&auto=format&fit=crop' },
  { id: 9, title: 'Micra Sans Specimen', by: 'Theo Bellweather', cat: 'Type', saved: '2 weeks ago', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=500&auto=format&fit=crop' },
];

const CATEGORIES = ['All', 'Interior', 'Product', 'Type', 'Architecture', 'Branding', 'Motion'];

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState(INITIAL_BOOKMARKS);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const results = useMemo(() => {
    return bookmarks.filter((b) => {
      const matchesCategory = category === 'All' || b.cat === category;
      const matchesQuery =
        query.trim() === '' ||
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.by.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [bookmarks, query, category]);

  function unsave(id) {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div>
          <h1>
            Your <em>bookmarks</em>
          </h1>
          <p className={styles.sub}>{bookmarks.length} items saved</p>
        </div>

        <div className={styles.search}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search bookmarks…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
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

      {results.length === 0 ? (
        <div className={styles.empty}>
          {bookmarks.length === 0
            ? "You haven't saved anything yet."
            : `Nothing matches “${query}” in ${category === 'All' ? 'any category' : category}.`}
        </div>
      ) : (
        <div className={styles.grid}>
          {results.map((b) => (
            <article key={b.id} className={styles.card}>
              <div className={styles.thumb} style={{ backgroundImage: `url('${b.img}')` }}>
                <span className={styles.catTag}>{b.cat}</span>
                <button
                  type="button"
                  className={styles.unsaveBtn}
                  title="Remove bookmark"
                  onClick={() => unsave(b.id)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 3h12v18l-6-4-6 4z" />
                  </svg>
                </button>
              </div>
              <div className={styles.cardBody}>
                <h3>{b.title}</h3>
                <div className={styles.cardFoot}>
                  <span>{b.by}</span>
                  <span className={styles.savedTime}>{b.saved}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}