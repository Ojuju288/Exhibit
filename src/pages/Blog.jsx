import { useMemo, useState } from 'react';
import styles from './Blog.module.css';

const POSTS = [
  {
    id: 1,
    title: 'Why the Best Portfolios Say No to Half Their Work',
    excerpt: 'Curation is a design skill in itself — and the studios that hire well can tell the difference immediately.',
    category: 'Design',
    author: 'Amara Odu',
    initial: 'A',
    date: 'Jul 8, 2026',
    readTime: '6 min read',
    cover: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop',
    body: [
      "Every portfolio review starts the same way: too much work, not enough editing. The instinct to show everything you've ever made is understandable — each piece took real effort — but it works against you. A reviewer forms an opinion of your taste within the first three projects. Everything after that either confirms it or muddies it.",
      "The strongest portfolios we've seen at Exhibit tend to have one thing in common: restraint. Five to eight projects, each one doing real work — showing range, showing process, showing a point of view — rather than twenty projects that all say roughly the same thing.",
      "If you're not sure what to cut, try this: for each project, write one sentence describing what it proves about you as a designer. If two projects prove the same thing, keep the stronger one and cut the other, no matter how much you like it.",
      "Curation isn't modesty. It's the same skill you use inside a single project — knowing what to leave out — applied to your career as a whole.",
    ],
  },
  {
    id: 2,
    title: 'Inside Ferra Labs: How a 6-Person Studio Ships Like a 60-Person One',
    excerpt: 'We sat down with Ferra Labs\u2019 founding team to unpack their process, tooling, and why they still refuse to hire a project manager.',
    category: 'Interviews',
    author: 'Kenji Sato',
    initial: 'K',
    date: 'Jul 5, 2026',
    readTime: '9 min read',
    cover: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop',
    body: [
      "Ferra Labs has shipped brand identities for three unicorns, two governments, and a mid-size airline — with a team you could fit around one conference table. We asked founder Theo Bellweather how.",
      "\u201cWe don't do status meetings,\u201d he told us. \u201cEvery project has a living brief doc and a Slack channel. If you need a meeting, that's usually a sign the brief was unclear, not that you need more syncing.\u201d",
      "The studio's other unusual habit: every designer ships their own work to the client directly, no account manager as a buffer. It sounds risky. Bellweather argues it's the opposite — designers who talk to clients directly make better decisions faster, because they're not translating feedback through a third party.",
      "It won't work for every studio. But for a team this size, moving this fast, it's hard to argue with the results.",
    ],
  },
  {
    id: 3,
    title: 'The Quiet Return of Serif Type in Product UI',
    excerpt: 'Sans-serif has dominated interface design for a decade. That\u2019s starting to change, and not just for editorial products.',
    category: 'Industry',
    author: 'Priya Nair',
    initial: 'P',
    date: 'Jun 30, 2026',
    readTime: '5 min read',
    cover: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
    body: [
      "For most of the last decade, 'clean UI' has meant one thing: geometric sans-serif, usually Inter or something that wants to be Inter. It's legible, neutral, safe. It's also, increasingly, everywhere — which is exactly why some studios are moving away from it.",
      "Serif typefaces carry warmth and specificity that neutral sans faces deliberately avoid. Used carefully — in headlines, in moments that want to feel considered rather than utilitarian — they can make a product feel designed rather than assembled from a component library.",
      "The risk is legibility at small sizes and across languages, which is why most of what we're seeing is hybrid: sans-serif for body copy and UI chrome, serif reserved for headlines and moments of emphasis. Exhibit's own interface leans this way deliberately.",
    ],
  },
  {
    id: 4,
    title: 'A Field Guide to Pricing Freelance Design Work in 2026',
    excerpt: 'Hourly, project-based, value-based \u2014 we broke down what 200 independent designers actually charge, and why.',
    category: 'Industry',
    author: 'Rowan Achebe',
    initial: 'R',
    date: 'Jun 24, 2026',
    readTime: '8 min read',
    cover: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop',
    body: [
      "We surveyed 200 independent designers across product, brand, and motion work. The single biggest predictor of higher rates wasn't years of experience — it was whether the designer priced by project rather than by hour.",
      "Hourly pricing caps your upside: the faster and better you get, the less you effectively earn per project. Project-based and value-based pricing decouple your income from your speed, which is why the highest earners in our survey had almost entirely moved away from hourly rates.",
      "That said, hourly still makes sense in a few situations — undefined scope, long-term retainers, or early in a relationship with a new client where trust hasn't been established yet. The data suggests it as a starting point, not an end state.",
    ],
  },
  {
    id: 5,
    title: 'What We Learned Running Exhibit\u2019s First Open Challenge',
    excerpt: '214 entries, 3 winners, and a lot of lessons about how to brief a design challenge well.',
    category: 'Design',
    author: 'Mira Voss',
    initial: 'M',
    date: 'Jun 18, 2026',
    readTime: '4 min read',
    cover: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=1200&auto=format&fit=crop',
    body: [
      "When we opened 'Reimagine the Transit Pass' as our first public challenge, we honestly weren't sure anyone would enter. 214 submissions later, the biggest lesson wasn't about design at all — it was about briefing.",
      "The entries we got in the first 48 hours, before we'd clarified a few ambiguous points in the brief, were noticeably more scattered than what came in during the final week. A tighter brief doesn't limit creativity — it gives people a clearer target to be creative against.",
      "We're taking that into every challenge going forward: fewer open-ended prompts, more specific constraints. Constraints, it turns out, are a gift, not a limitation.",
    ],
  },
];

const CATEGORIES = ['All', 'Design', 'Industry', 'Interviews'];

export default function Blog() {
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(null);

  const list = useMemo(
    () => (category === 'All' ? POSTS : POSTS.filter((p) => p.category === category)),
    [category]
  );

  const open = POSTS.find((p) => p.id === openId) || null;

  // ---------- POST DETAIL VIEW ----------
  if (open) {
    const related = POSTS.filter((p) => p.id !== open.id).slice(0, 3);
    return (
      <div className={styles.page}>
        <button type="button" className={styles.backBtn} onClick={() => setOpenId(null)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          All articles
        </button>

        <article className={styles.post}>
          <span className={styles.postTag}>{open.category}</span>
          <h1 className={styles.postTitle}>{open.title}</h1>

          <div className={styles.byline}>
            <div className={styles.avatar}>{open.initial}</div>
            <div>
              <div className={styles.bylineName}>{open.author}</div>
              <div className={styles.bylineMeta}>{open.date} · {open.readTime}</div>
            </div>
          </div>

          <div className={styles.cover} style={{ backgroundImage: `url('${open.cover}')` }} />

          <div className={styles.body}>
            {open.body.map((para, i) => (
              <p key={i} className={i === 1 ? styles.pullish : undefined}>{para}</p>
            ))}
          </div>
        </article>

        <div className={styles.relatedSection}>
          <h2>More from the blog</h2>
          <div className={styles.relatedGrid}>
            {related.map((p) => (
              <article key={p.id} className={styles.relatedCard} onClick={() => setOpenId(p.id)}>
                <div className={styles.relatedThumb} style={{ backgroundImage: `url('${p.cover}')` }} />
                <div className={styles.relatedBody}>
                  <span className={styles.relatedTag}>{p.category}</span>
                  <h4>{p.title}</h4>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---------- LIST VIEW ----------
  const [featured, ...rest] = list;

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1>
          From the <em>studio desk</em>
        </h1>
        <p className={styles.sub}>Notes on design, the industry, and the people making both.</p>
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

      {!featured ? (
        <div className={styles.empty}>No articles in this category yet.</div>
      ) : (
        <>
          <article className={styles.featured} onClick={() => setOpenId(featured.id)}>
            <div className={styles.featuredCover} style={{ backgroundImage: `url('${featured.cover}')` }} />
            <div className={styles.featuredBody}>
              <span className={styles.tag}>{featured.category}</span>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <div className={styles.meta}>
                <div className={styles.avatarSm}>{featured.initial}</div>
                <span>{featured.author} · {featured.date} · {featured.readTime}</span>
              </div>
            </div>
          </article>

          <div className={styles.list}>
            {rest.map((p) => (
              <article key={p.id} className={styles.row} onClick={() => setOpenId(p.id)}>
                <div className={styles.rowThumb} style={{ backgroundImage: `url('${p.cover}')` }} />
                <div className={styles.rowBody}>
                  <span className={styles.tag}>{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <div className={styles.meta}>
                    <span>{p.author} · {p.date} · {p.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}