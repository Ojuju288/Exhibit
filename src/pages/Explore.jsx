import { useMemo, useState } from 'react';
import styles from './Explore.module.css';

// Swap this for your real API data — shape kept intentionally simple.
const PROJECTS = [
  { id: 1,  title: 'Glasshouse Reader',        by: 'Mira Voss',       cat: 'Product',      likes: 812, img: 'https://picsum.photos/seed/exp1/640/480',  tall: true  },
  { id: 2,  title: 'Ferra Type System',        by: 'Theo Bellweather',cat: 'Branding',      likes: 1204,img: 'https://picsum.photos/seed/exp2/640/420' },
  { id: 3,  title: 'Nightshift Console',       by: 'Priya Anand',     cat: 'UI/UX',         likes: 2310,img: 'https://picsum.photos/seed/exp3/640/520', tall: true  },
  { id: 4,  title: 'Sable & Ash Packaging',    by: 'Rowan Achebe',    cat: 'Branding',      likes: 645, img: 'https://picsum.photos/seed/exp4/640/400' },
  { id: 5,  title: 'Kestrel Motion Study',     by: 'Yuki Tanabe',     cat: 'Motion',        likes: 1890,img: 'https://picsum.photos/seed/exp5/640/460' },
  { id: 6,  title: 'Marrow Architecture',      by: 'Elin Cross',      cat: 'Architecture',  likes: 998, img: 'https://picsum.photos/seed/exp6/640/540', tall: true  },
  { id: 7,  title: 'Tallow Illustration Set',  by: 'Ben Okri Adeyemi',cat: 'Illustration',  likes: 733, img: 'https://picsum.photos/seed/exp7/640/420' },
  { id: 8,  title: 'Currents Dashboard',       by: 'Mira Voss',       cat: 'UI/UX',         likes: 1567,img: 'https://picsum.photos/seed/exp8/640/440' },
  { id: 9,  title: 'Ember Studio Identity',    by: 'Theo Bellweather',cat: 'Branding',      likes: 2044,img: 'https://picsum.photos/seed/exp9/640/500', tall: true  },
  { id: 10, title: 'Fieldnote Editorial',      by: 'Priya Anand',     cat: 'Illustration',  likes: 421, img: 'https://picsum.photos/seed/exp10/640/420' },
  { id: 11, title: 'Loam Pavilion',            by: 'Elin Cross',      cat: 'Architecture',  likes: 1102,img: 'https://picsum.photos/seed/exp11/640/460' },
  { id: 12, title: 'Vellum Onboarding Flow',   by: 'Rowan Achebe',    cat: 'Product',       likes: 887, img: 'https://picsum.photos/seed/exp12/640/420' },
];

const CATEGORIES = ['All', 'UI/UX', 'Branding', 'Illustration', 'Architecture', 'Product', 'Motion'];
const SORTS = ['Trending', 'Newest', 'Most saved'];

export default function Explore() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Trending');

  const results = useMemo(() => {
    let list = PROJECTS.filter((p) => {
      const matchesCategory = category === 'All' || p.cat === category;
      const matchesQuery =
        query.trim() === '' ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.by.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });

    if (sort === 'Most saved') list = [...list].sort((a, b) => b.likes - a.likes);
    if (sort === 'Newest') list = [...list].sort((a, b) => b.id - a.id);
    // 'Trending' keeps curated/default order

    return list;
  }, [query, category, sort]);

  return (
    <div className={styles.explore}>
      <header className={styles.head}>
        <div className={styles.titles}>
          <h1>
            Explore <em>the shelf</em>
          </h1>
          <p className={styles.sub}>{results.length} pieces currently on view</p>
        </div>

        <div className={styles.searchRow}>
          <div className={styles.search}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="Search projects or designers…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select
            className={styles.sortSelect}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort by"
          >
            {SORTS.map((s) => (
              <option key={s} value={s}>
                Sort · {s}
              </option>
            ))}
          </select>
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
          <p>Nothing matches “{query}” in {category === 'All' ? 'any category' : category}.</p>
          <button
            className={styles.clearBtn}
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className={styles.masonry}>
          {results.map((p) => (
            <article
              key={p.id}
              className={`${styles.card} ${p.tall ? styles.cardTall : ''}`}
            >
              <div className={styles.thumb} style={{ backgroundImage: `url(${p.img})` }}>
                <span className={styles.catTag}>{p.cat}</span>
              </div>
              <div className={styles.cardBody}>
                <h3>{p.title}</h3>
                <div className={styles.byRow}>
                  <span>{p.by}</span>
                  <span className={styles.likes}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21s-6.7-4.35-9.3-8.1C.9 10.1 1.7 6.6 4.7 5.2c2.2-1 4.6-.3 6 1.5.5.6 1.3.6 1.8 0 1.4-1.8 3.8-2.5 6-1.5 3 1.4 3.8 4.9 2 7.7C18.7 16.65 12 21 12 21Z" />
                    </svg>
                    {p.likes.toLocaleString()}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}