import { Heart, MessageCircle } from 'lucide-react';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, tall = false }) {
  return (
    <div className={`${styles.card} ${tall ? styles.cardTall : ''}`}>
      <div
        className={styles.thumb}
        style={{ background: `linear-gradient(150deg, ${project.accent}55, var(--color-panel) 70%)` }}
      />
      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.category}>{project.category}</p>

        <div className={styles.footer}>
          <div className={styles.author}>
            <div className={styles.authorAvatar}>{project.author[0]}</div>
            <span>{project.author}</span>
          </div>

          <div className={styles.stats}>
            <span className={styles.stat}>
              <Heart size={13} /> {project.likes}
            </span>
            <span className={styles.stat}>
              <MessageCircle size={13} /> {project.comments}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
