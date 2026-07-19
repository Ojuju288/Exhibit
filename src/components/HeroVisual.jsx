import { useEffect, useRef } from 'react';
import styles from './HeroVisual.module.css';

const FLOATING_CARDS = [
  { title: 'Finova App', category: 'UI/UX', likes: '2.4k', color: '#3b82f6', delay: 0, x: 10, y: 12 },
  { title: 'Vertex Brand', category: 'Branding', likes: '1.8k', color: '#8b7fd9', delay: 0.4, x: 52, y: 8 },
  { title: 'Aurora Web', category: 'Web Design', likes: '3.1k', color: '#3fd9c7', delay: 0.8, x: 28, y: 52 },
  { title: 'Watch Concept', category: '3D Design', likes: '980', color: '#f59e0b', delay: 1.2, x: 62, y: 55 },
];

export default function HeroVisual() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Subtle parallax on mouse move
    function handleMouseMove(e) {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;

      const cards = container.querySelectorAll('[data-card]');
      cards.forEach((card, i) => {
        const depth = 0.8 + i * 0.15;
        card.style.transform = `translate(${dx * 12 * depth}px, ${dy * 8 * depth}px)`;
      });
    }

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={styles.visual} ref={containerRef}>
      {/* Background glow orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      {/* Grid lines overlay */}
      <div className={styles.grid} />

      {/* Floating project cards */}
      {FLOATING_CARDS.map((card, i) => (
        <div
          key={card.title}
          data-card
          className={styles.card}
          style={{
            left: `${card.x}%`,
            top: `${card.y}%`,
            animationDelay: `${card.delay}s`,
            '--card-color': card.color,
          }}
        >
          <div className={styles.cardThumb} style={{ background: `linear-gradient(135deg, ${card.color}33, ${card.color}11)` }}>
            <div className={styles.cardGlow} style={{ background: card.color }} />
          </div>
          <div className={styles.cardBody}>
            <span className={styles.cardTitle}>{card.title}</span>
            <span className={styles.cardMeta}>{card.category} · ♥ {card.likes}</span>
          </div>
        </div>
      ))}

      {/* Central glowing ring */}
      <div className={styles.ring} />
      <div className={styles.ringInner} />

      {/* Live indicator */}
      <div className={styles.liveTag}>
        <span className={styles.liveDot} />
        <span>Live projects</span>
      </div>
    </div>
  );
}
