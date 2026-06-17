import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LogoProvider, useLogoContext } from './context/LogoContext';
import FloatingNav from './components/FloatingNav/FloatingNav';
import HeroSection from './components/HeroSection/HeroSection';
import BrandSection from './components/BrandSection/BrandSection';
import LogoCanvas from './components/HeroHeader/LogoCanvas';
import { LOGO_SIZE, LOGO_HALF } from './constants';

gsap.registerPlugin(ScrollTrigger);

function LogoOrchestrator({ setShowShadow }) {
  const { logoRef, scalerRef, dotRef, dotSizeRef } = useLogoContext();
  const shadowRef = useRef(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    let tickerFunc;

    const buildAnimation = () => {
      if (!logoRef.current || !scalerRef.current || !dotRef.current || !dotSizeRef.current) return;

      const logoEl = logoRef.current;
      const scalerEl = scalerRef.current;
      const dotEl = dotRef.current;

      const proxy = { p: 0 };

      ScrollTrigger.create({
        trigger: '#brand',
        start: 'top bottom',
        end: 'top 15%',
        scrub: 1.8,
        animation: gsap.to(proxy, { p: 1, ease: 'none' })
      });

      const dotRect = dotEl.getBoundingClientRect();
      const dotAbsCenterX = dotRect.left + window.scrollX + dotRect.width / 2;
      const dotAbsCenterY = dotRect.top + window.scrollY + dotRect.height / 2;

      const restX = window.innerWidth / 2;
      const restY = window.innerHeight / 2;

      const dotSizeRect = dotSizeRef.current.getBoundingClientRect();
      const dotDiam = Math.max(dotSizeRect.height, 12);
      const endScale = dotDiam / LOGO_SIZE;

      tickerFunc = () => {
        const p = proxy.p;

        const viewportDotX = dotAbsCenterX - window.scrollX;
        const viewportDotY = dotAbsCenterY - window.scrollY;

        gsap.set(logoEl, {
          x: (viewportDotX - restX) * p,
          y: (viewportDotY - restY) * p,
        });

        gsap.set(scalerEl, {
          scale: gsap.utils.interpolate(1, endScale, p),
        });

        if (p > 0.5 && shadowRef.current) {
          shadowRef.current = false;
          setShowShadow(false);
        } else if (p <= 0.5 && !shadowRef.current) {
          shadowRef.current = true;
          setShowShadow(true);
        }
      };

      gsap.ticker.add(tickerFunc);
    };

    const init = () => {
      if (!logoRef.current || !scalerRef.current || !dotRef.current) return;
      buildAnimation();
    };

    const ro = new ResizeObserver(() => {
      ro.disconnect();
      init();
    });

    document.fonts.ready.then(() => {
      ro.observe(document.body);
    });

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.getAll().forEach(st => st.kill());
        if (tickerFunc) gsap.ticker.remove(tickerFunc);
        buildAnimation();
      }, 150);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
      ro.disconnect();
      clearTimeout(resizeTimer);
      ScrollTrigger.getAll().forEach(st => st.kill());
      gsap.ticker.remove(lenis.raf);
      if (tickerFunc) gsap.ticker.remove(tickerFunc);
    };
  }, [logoRef, scalerRef, dotRef, dotSizeRef, setShowShadow]);

  return null;
}

function FixedLogoOverlay({ showShadow }) {
  const { logoRef, scalerRef } = useLogoContext();
  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50, overflow: 'visible' }}>
      {/* Layer 1 — logoRef: position only, GSAP sets x,y */}
      <div ref={logoRef} id="logo-positioner" style={{
        position: 'fixed',
        width: `${LOGO_SIZE}px`, height: `${LOGO_SIZE}px`,
        top: `calc(50vh - ${LOGO_HALF}px)`,
        left: `calc(50vw - ${LOGO_HALF}px)`,
        overflow: 'visible',
        willChange: 'transform',
      }}>
        {/* Layer 2 — scalerRef: scale only, GSAP sets scale */}
        <div ref={scalerRef} id="logo-scaler" style={{
          position: 'absolute', inset: 0,
          transformOrigin: 'center center',
          overflow: 'visible',
          willChange: 'transform',
        }}>
          {/* Layer 3 — fixed size Canvas, R3F never resizes */}
          <LogoCanvas scale={0.38} position={[0, 0, 0]} showShadow={showShadow} />
        </div>
      </div>
    </div>
  );
}

import { useState, useRef } from 'react';

function App() {
  const [showShadow, setShowShadow] = useState(true);

  return (
    <LogoProvider>
      <LogoOrchestrator setShowShadow={setShowShadow} />
      <FloatingNav />
      <FixedLogoOverlay showShadow={showShadow} />
      <main>
        <HeroSection />
        <BrandSection />
        <section id="work" style={{
          minHeight: '100vh',
          background: 'var(--bg-pure)',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          padding: '6rem 4vw'
        }}>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Work</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, letterSpacing: '-0.04em' }}>What We Build</h2>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--text-muted)' }}>Selected Work placeholder</p>
        </section>
      </main>
    </LogoProvider>
  );
}

export default App;
