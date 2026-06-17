import { useEffect, useState, useRef } from 'react';
import styles from './FloatingNav.module.css';

export default function FloatingNav() {
  const [theme, setTheme] = useState('light');
  const navRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      navRef.current?.classList.toggle(styles.scrolled, window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header ref={navRef} className={styles.nav}>
      <a href="/" className={styles.wordmark}>OneReign</a>
      <div className={styles.pills}>
        <button 
          className={`${styles.pill} ${styles.themePill}`} 
          onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          type="button"
        >
          {theme === 'light' ? '☽' : '☀'}
        </button>
        <button type="button" className={`${styles.pill} ${styles.contactPill}`}>
          <div className={styles.iconCircle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          </div>
          Get in touch
        </button>
        <button type="button" className={`${styles.pill} ${styles.menuPill}`}>
          <div className={styles.menuCircle}>
            <div className={styles.dot} />
            <div className={styles.dot} />
          </div>
          MENU
        </button>
      </div>
    </header>
  );
}
