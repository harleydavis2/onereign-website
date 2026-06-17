import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CountUp } from 'countup.js';
import { useLogoContext } from '../../context/LogoContext';
import styles from './BrandSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function BrandSection() {
  const { dotRef, dotSizeRef } = useLogoContext();

  useEffect(() => {
    gsap.from('#brand .char, #brand .iChar', {
      y: 60,
      opacity: 0,
      stagger: 0.04,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '#brand',
        start: 'top 70%',
      },
    });

    gsap.from('.metricValue', {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.7,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: '.metrics',
        start: 'top 85%',
        onEnter: () => {
          const metrics = [
            { id: 'metric-0', endVal: 80, suffix: '+' },
            { id: 'metric-1', endVal: 6, suffix: ' yrs' },
            { id: 'metric-2', endVal: 12, suffix: '' },
          ];
          metrics.forEach((m) => {
            const countUp = new CountUp(m.id, m.endVal, { suffix: m.suffix, duration: 2 });
            if (!countUp.error) countUp.start();
          });
        }
      },
    });
  }, []);

  return (
    <section id="brand" className={styles.brand} aria-label="OneReign brand">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>
          <span className={styles.rule} aria-hidden="true" />
          Design × Engineering
        </p>

        <h1 className={styles.brandName} aria-label="OneReign">
          <span aria-hidden="true" className={styles.wordGroup}>
            {/* O n e R e */}
            {['O','n','e','R','e'].map((ch,i) => <span key={`pre-${i}`} className={styles.char}>{ch}</span>)}

            {/* The "i" — dot hidden, anchor visible to GSAP */}
            <span className={styles.iWrap}>
              <span className={styles.iChar}>i</span>
              <span ref={dotRef} className={styles.dotAnchor} id="i-dot-anchor" aria-hidden="true" />
              <span
                ref={dotSizeRef}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  visibility: 'hidden',
                  fontSize: '0.18em',
                  lineHeight: 1,
                  top: 0, left: 0,
                  pointerEvents: 'none',
                  userSelect: 'none',
                }}
              >
                ·
              </span>
            </span>

            {/* g n */}
            {['g','n'].map((ch,i) => <span key={`post-${i}`} className={styles.char}>{ch}</span>)}
          </span>
        </h1>

        <div className={styles.taglineBlock}>
          <p className={styles.tagline}>
            Engineering the <em className={styles.em}>future</em>, by design.
          </p>
        </div>

        <dl className={styles.metrics}>
          {[
            { id: 'metric-0', defaultText: '0+', label: 'Projects shipped' },
            { id: 'metric-1', defaultText: '0 yrs', label: 'In practice' },
            { id: 'metric-2', defaultText: '0', label: 'Global clients' },
          ].map(({ id, defaultText, label }) => (
            <div key={label} className={styles.metric}>
              <dt id={id} className={`metricValue ${styles.metricValue}`}>{defaultText}</dt>
              <dd className={styles.metricLabel}>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
