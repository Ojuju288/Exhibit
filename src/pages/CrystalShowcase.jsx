import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollScene from '../components/scene/ScrollScene';
import { SHOWCASE_PROJECTS } from '../data/showcaseProjects';
import styles from './CrystalShowcase.module.css';

// Total scroll "budget": 1 intro viewport + 1 viewport per project +
// 1 closing viewport. Each viewport-height of scroll moves the camera
// to roughly the next waypoint — keeps scroll feel and camera pacing
// directly tied together rather than diverging over a long page.
const VIEWPORTS_PER_PROJECT = 1;

export default function CrystalShowcase() {
  const trackRef = useRef(null);
  const progressRef = useRef(0);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  useEffect(() => {
    function handleScroll() {
      const track = trackRef.current;
      if (!track) return;

      const vh = window.innerHeight;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const trackHeight = track.offsetHeight;
      const scrolledIntoTrack = window.scrollY - trackTop;
      const scrollableDistance = trackHeight - vh;

      const progress = scrollableDistance > 0
        ? Math.max(0, Math.min(1, scrolledIntoTrack / scrollableDistance))
        : 0;

      progressRef.current = progress;

      // Which project "station" is currently most in view, for the text
      // overlay focus state — independent of the smoothed camera position.
      const stationProgress = progress * SHOWCASE_PROJECTS.length;
      const idx = Math.max(0, Math.min(SHOWCASE_PROJECTS.length - 1, Math.floor(stationProgress)));
      setFocusedIndex(progress <= 0.001 || progress >= 0.999 ? -1 : idx);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const trackHeightVh = (SHOWCASE_PROJECTS.length + 2) * VIEWPORTS_PER_PROJECT * 100;

  return (
    <div className={styles.page}>
      <div className={styles.canvasFixed}>
        <ScrollScene
          projects={SHOWCASE_PROJECTS}
          progressRef={progressRef}
          focusedIndex={focusedIndex}
        />
      </div>

      <nav className={styles.nav}>
        <Link to="/" className={styles.navLogo}>Exhibit</Link>
        <Link to="/register" className={styles.navCta}>Join Exhibit</Link>
      </nav>

      <div className={styles.scrollTrack} ref={trackRef} style={{ height: `${trackHeightVh}vh` }}>
        <section className={styles.intro}>
          <p className={styles.introEyebrow}>A gallery for hire</p>
          <h1 className={styles.introTitle}>
            Every project, <span>a piece worth exhibiting.</span>
          </h1>
          <p className={styles.introSub}>
            Scroll through a handful of the work designers are showcasing
            on Exhibit right now — each one a crystal in the collection.
          </p>
          <div className={styles.scrollCue}>
            <span>Scroll</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </section>

        {SHOWCASE_PROJECTS.map((project, i) => (
          <div className={styles.station} key={project.id}>
            <div
              className={`${styles.stationCard} ${i === focusedIndex ? styles.focused : ''}`}
              style={{ '--station-color': project.color }}
            >
              <p className={styles.stationEyebrow}>{project.category}</p>
              <h2 className={styles.stationTitle}>{project.title}</h2>
              <p className={styles.stationDesigner}>by {project.designer}</p>
            </div>
          </div>
        ))}

        <section className={styles.closing}>
          <h2 className={styles.closingTitle}>Showcase Your Vision.</h2>
          <p className={styles.closingSub}>
            Build a portfolio that gets discovered, not just stored. Join the
            designers already showing their work on Exhibit.
          </p>
          <Link to="/register" className={styles.closingCta}>
            Start Sharing →
          </Link>
        </section>
      </div>
    </div>
  );
}
