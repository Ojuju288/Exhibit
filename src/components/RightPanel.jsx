import styles from './RightPanel.module.css';

const TOP_CREATORS = [
  { rank: 1, name: 'Olivia Rhye', handle: '@olivia.rhye', color: '#3b82f6' },
  { rank: 2, name: 'Daniel Kim', handle: '@danielkim', color: '#8b7fd9' },
  { rank: 3, name: 'Sofia Davis', handle: '@sofia.davis', color: '#3fd9c7' },
  { rank: 4, name: 'Mike Johnson', handle: '@mike.johnson', color: '#f59e0b' },
  { rank: 5, name: 'Liam Anderson', handle: '@liam.anderson', color: '#ff6b5e' },
];

const POPULAR_TAGS = [
  { label: 'UI/UX', count: '12.4k', color: '#8b7fd9' },
  { label: 'Web Design', count: '8.7k', color: '#3fd9c7' },
  { label: 'Branding', count: '6.2k', color: '#f59e0b' },
  { label: 'Illustration', count: '4.8k', color: '#ff6b5e' },
  { label: '3D Design', count: '4.5k', color: '#3b82f6' },
  { label: 'Typography', count: '3.1k', color: '#22c55e' },
];

export default function RightPanel() {
  return (
    <aside className={styles.panel}>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Top Creators</h3>
          <button className={styles.viewAll}>View all</button>
        </div>
        <div className={styles.creatorList}>
          {TOP_CREATORS.map((creator) => (
            <div key={creator.rank} className={styles.creatorRow}>
              <span className={styles.creatorRank}>{creator.rank}</span>
              <div className={styles.creatorAvatar} style={{ background: `${creator.color}22`, color: creator.color }}>
                {creator.name[0]}
              </div>
              <div className={styles.creatorInfo}>
                <span className={styles.creatorName}>{creator.name}</span>
                <span className={styles.creatorHandle}>{creator.handle}</span>
              </div>
              <button className={styles.followBtn}>+</button>
            </div>
          ))}
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Popular Tags</h3>
          <button className={styles.viewAll}>View all</button>
        </div>
        <div className={styles.tagGrid}>
          {POPULAR_TAGS.map((tag) => (
            <div key={tag.label} className={styles.tag}>
              <span className={styles.tagDot} style={{ background: tag.color }} />
              <span className={styles.tagLabel}>{tag.label}</span>
              <span className={styles.tagCount}>{tag.count}</span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}