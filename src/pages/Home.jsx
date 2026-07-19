import { useEffect, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import heroVideo from '../assets/hero-lotus.mp4';
import styles from './Home.module.css';

const FEATURE_CARDS = [
  {
    title: 'Showcase your craft',
    body: 'Build a portfolio that reads like a gallery wall. Upload projects, organize collections, and let your best work do the talking.',
  },
  {
    title: 'Get discovered',
    body: 'Clients browse by category and style. A strong profile means inbound inquiries — not just cold outreach you have to chase.',
  },
  {
    title: 'Work, paid simply',
    body: 'Apply to briefs, message clients, and get paid through the platform. No spreadsheets, no chasing invoices.',
  },
];

export default function Home() {
  const { user } = useAuth();

  const videoElRef = useRef(null);
  const particlesCanvasRef = useRef(null);
  const heroRef = useRef(null);
  const cardsTriggerRef = useRef(null);
  const fixedCardsRef = useRef(null);
  const cardsGridRef = useRef(null);
  const sectionThreeInnerRef = useRef(null);

  const [sectionThreeVisible, setSectionThreeVisible] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const shouldRedirect = Boolean(user);

  useEffect(() => {
    if (shouldRedirect) return;

    // ===================== SCROLL VIDEO =====================
    // Directly seeks the <video> element's currentTime based on scroll
    // position. Simpler and more broadly reliable than frame-by-frame
    // canvas extraction — every modern browser supports video.currentTime
    // seeking, so this is the safest default rather than a fallback.
    const videoEl = videoElRef.current;
    let rafId;
    let videoSeeking = false;

    function getScrollBounds() {
      const vh = window.innerHeight;
      return { start: vh * 0.5, end: document.documentElement.scrollHeight - vh };
    }

    function getProgress() {
      const { start, end } = getScrollBounds();
      const range = end - start;
      if (range <= 0) return 0;
      return Math.max(0, Math.min(1, (window.scrollY - start) / range));
    }

    function videoTick() {
      if (videoEl.duration && isFinite(videoEl.duration) && videoEl.readyState >= 2) {
        const progress = getProgress();
        const target = progress * videoEl.duration;
        if (!videoSeeking && Math.abs(videoEl.currentTime - target) > 0.03) {
          videoSeeking = true;
          videoEl.currentTime = target;
        }
      }
      rafId = requestAnimationFrame(videoTick);
    }

    const onSeeked = () => { videoSeeking = false; };
    const onCanPlay = () => { setVideoReady(true); };

    videoEl.addEventListener('seeked', onSeeked);
    videoEl.addEventListener('canplay', onCanPlay);
    videoEl.addEventListener('loadeddata', onCanPlay);

    // If the video's metadata is already loaded by the time this effect
    // runs (e.g. fast cache hit), canplay/loadeddata may never fire again.
    if (videoEl.readyState >= 2) setVideoReady(true);

    rafId = requestAnimationFrame(videoTick);

    // ===================== PARTICLES =====================
    const pCanvas = particlesCanvasRef.current;
    const pCtx = pCanvas.getContext('2d');
    let particles = [];
    let particlesRafId;

    function resizeParticles() {
      pCanvas.width = window.innerWidth;
      pCanvas.height = window.innerHeight;
      createParticles();
    }

    function createParticles() {
      particles = [];
      const count = Math.floor((pCanvas.width * pCanvas.height) / 12000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * pCanvas.width,
          y: Math.random() * pCanvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.6 + 0.2,
        });
      }
    }

    function animateParticles() {
      pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = pCanvas.width;
        if (p.x > pCanvas.width) p.x = 0;
        if (p.y < 0) p.y = pCanvas.height;
        if (p.y > pCanvas.height) p.y = 0;
        pCtx.beginPath();
        pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        pCtx.fillStyle = `rgba(201, 161, 92, ${p.opacity})`;
        pCtx.fill();
      }
      particlesRafId = requestAnimationFrame(animateParticles);
    }

    resizeParticles();
    window.addEventListener('resize', resizeParticles);
    particlesRafId = requestAnimationFrame(animateParticles);

    // ===================== HERO FADE =====================
    function updateHeroOpacity() {
      const fade = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.3));
      if (heroRef.current) heroRef.current.style.opacity = fade;
    }
    window.addEventListener('scroll', updateHeroOpacity, { passive: true });

    // ===================== FIXED CARDS REVEAL =====================
    const fixedCards = fixedCardsRef.current;
    const cardsGrid = cardsGridRef.current;
    let cardsRafId;

    function tickCards() {
      const trigger = cardsTriggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const triggerTop = rect.top + window.scrollY;
      const triggerHeight = rect.height;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      const start = triggerTop - vh * 0.5;
      const end = triggerTop + triggerHeight - vh * 0.3;
      const range = end - start;

      let progress = range > 0 ? (scrollY - start) / range : 0;
      progress = Math.max(0, Math.min(1, progress));

      const isActive = scrollY >= start - vh * 0.2 && scrollY <= end + vh * 0.3;
      const fadeIn = Math.min(1, Math.max(0, (scrollY - (start - vh * 0.2)) / (vh * 0.2)));
      const fadeOut = Math.min(1, Math.max(0, (end + vh * 0.3 - scrollY) / (vh * 0.3)));
      const containerOpacity = isActive ? Math.min(fadeIn, fadeOut) : 0;

      fixedCards.style.opacity = containerOpacity;
      fixedCards.style.pointerEvents = containerOpacity > 0.1 ? 'auto' : 'none';

      const isMobile = window.innerWidth < 768;
      const revealPct = progress * 130;
      if (isMobile) {
        cardsGrid.style.maskImage = `linear-gradient(to bottom, black ${revealPct}%, transparent ${revealPct + 20}%)`;
        cardsGrid.style.webkitMaskImage = `linear-gradient(to bottom, black ${revealPct}%, transparent ${revealPct + 20}%)`;
      } else {
        cardsGrid.style.maskImage = `linear-gradient(to right, black ${revealPct}%, transparent ${revealPct + 15}%)`;
        cardsGrid.style.webkitMaskImage = `linear-gradient(to right, black ${revealPct}%, transparent ${revealPct + 15}%)`;
      }

      cardsRafId = requestAnimationFrame(tickCards);
    }
    cardsRafId = requestAnimationFrame(tickCards);

    // ===================== SECTION 3 INTERSECTION =====================
    const sectionThreeInner = sectionThreeInnerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionThreeVisible(true);
          observer.unobserve(sectionThreeInner);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionThreeInner) observer.observe(sectionThreeInner);

    // ===================== CLEANUP =====================
    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(particlesRafId);
      cancelAnimationFrame(cardsRafId);
      window.removeEventListener('resize', resizeParticles);
      window.removeEventListener('scroll', updateHeroOpacity);
      videoEl.removeEventListener('seeked', onSeeked);
      videoEl.removeEventListener('canplay', onCanPlay);
      videoEl.removeEventListener('loadeddata', onCanPlay);
      observer.disconnect();
    };
  }, [shouldRedirect]);

  if (shouldRedirect) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className={styles.page}>
      {/* Scroll-scrubbed video background */}
      <div className={styles.videoContainer}>
        <video
          ref={videoElRef}
          src={heroVideo}
          muted
          playsInline
          preload="auto"
          style={{ opacity: videoReady ? 1 : 0 }}
        />
        <div className={styles.videoOverlay} />
      </div>

      {/* Particles */}
      <canvas className={styles.particlesCanvas} ref={particlesCanvasRef} />

      {/* Fixed feature cards (revealed mid-scroll) */}
      <div className={styles.fixedCards} ref={fixedCardsRef}>
        <div className={styles.cardsGrid} ref={cardsGridRef}>
          {FEATURE_CARDS.map((card) => (
            <div className={styles.card} key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Nav */}
      <nav className={styles.nav}>
        <div className={styles.navLeft}>
          <span className={styles.logo}>exhibit</span>
          <div className={styles.navLinks}>
            <Link to="/discover">Explore</Link>
            <Link to="/jobs">Jobs</Link>
          </div>
        </div>
        <div className={styles.navActions}>
          <Link to="/login" className={styles.navLoginLink}>Log in</Link>
          <Link to="/register" className={styles.navSignupLink}>Sign up</Link>
        </div>
      </nav>

      {/* Main content */}
      <div className={styles.content}>
        <section className={styles.hero} ref={heroRef}>
          <div className={styles.heroGradient} />
          <div className={styles.heroContent}>
            <p className={styles.heroSubtitle}>A gallery for hire:</p>
            <h1 className={styles.heroTitle}>
              Instantly showcase your
              <br />
              <span className={styles.underlined}>
                <span className={styles.underlineBar} />
                <span>creative work</span>
              </span>{' '}
              to clients who are looking.
            </h1>
            <div className={styles.ctas}>
              <div className={styles.statBox}>
                <span className={styles.statDot} />
                <span className={styles.statText}>25,000+ designers already on Exhibit</span>
              </div>
              <Link to="/register" className={styles.ctaBtn}>
                Get Started <span>→</span>
              </Link>
            </div>
          </div>
          <div className={styles.bounceArrow}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </section>

        <div className={styles.spacer150} />
        <div className={styles.spacer200} ref={cardsTriggerRef} />
        <div className={styles.spacer100} />

        <section className={styles.sectionThree}>
          <div
            className={`${styles.sectionThreeInner} ${sectionThreeVisible ? styles.visible : ''}`}
            ref={sectionThreeInnerRef}
          >
            <p>Your work deserves an audience.</p>
            <h2>Exhibit it.</h2>
            <Link to="/register" className={`${styles.ctaBtn} ${styles.sectionThreeCta}`}>
              Start Sharing <span>→</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
