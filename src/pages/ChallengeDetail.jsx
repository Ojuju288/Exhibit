import { useParams, Link, Navigate } from 'react-router-dom';
import { CHALLENGES } from '../data/challenges';
import styles from './ChallengeDetail.module.css';

export default function ChallengeDetail() {
  const { slug } = useParams();
  const challenge = CHALLENGES.find((c) => c.slug === slug);

  if (!challenge) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className={styles.main}>
      <Link to="/dashboard" className={styles.back}>← Back to dashboard</Link>

      <div
        className={styles.hero}
        style={{ backgroundImage: `url('${challenge.heroImg}')` }}
      >
        <div className={styles.heroOverlay}>
          <div className={styles.eyebrow}>Open call</div>
          <h1>{challenge.title}</h1>
        </div>
      </div>

      <div className={styles.metaRow}>
        <span>{challenge.meta}</span>
        <div className={styles.prizeBox}>
          <span className={styles.prizeAmount}>{challenge.prize}</span>
          <span className={styles.prizeLabel}>Prize pool</span>
        </div>
      </div>

      <p className={styles.excerpt}>{challenge.excerpt}</p>

      <div className={styles.body}>
        {challenge.body.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className={styles.ctaRow}>
        <button type="button" className={styles.btnPrimary}>Submit an entry →</button>
      </div>
    </main>
  );
}