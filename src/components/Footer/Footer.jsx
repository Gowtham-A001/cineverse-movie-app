import React from 'react';
import { Film, Globe, Mail, Heart } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.leftSection}>
          <div className={styles.logo}>
            <Film className={styles.logoIcon} />
            <span className={styles.logoText}>Cine<span>Verse</span></span>
          </div>
          <p className={styles.tagline}>
            Your ultimate space for discovering, tracking, and reviewing films.
          </p>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} CineVerse. Made with <Heart size={12} className={styles.heart} /> for film lovers.
          </p>
        </div>
        
        <div className={styles.middleSection}>
          <h4 className={styles.sectionTitle}>Explore</h4>
          <ul className={styles.linksList}>
            <li><a href="/">Home</a></li>
            <li><a href="/explore">Trending Movies</a></li>
            <li><a href="/explore?genre=Sci-Fi">Sci-Fi Hits</a></li>
            <li><a href="/explore?genre=Horror">Horror Nights</a></li>
          </ul>
        </div>

        <div className={styles.rightSection}>
          <h4 className={styles.sectionTitle}>Disclaimer</h4>
          <p className={styles.disclaimerText}>
            This is a portfolio project inspired by letterboxd layouts. Movie information and graphics are powered by mock services and Unsplash. No commercial licensing implied.
          </p>
          <div className={styles.socials}>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="Website" className={styles.socialLink}>
              <Globe size={20} />
            </a>
            <a href="mailto:info@cineverse.com" target="_blank" rel="noreferrer" aria-label="Email" className={styles.socialLink}>
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
