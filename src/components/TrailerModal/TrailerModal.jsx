import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import styles from './TrailerModal.module.css';

export default function TrailerModal({ isOpen, onClose, trailerUrl, movieTitle }) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>{movieTitle} - Official Trailer</h3>
          <button className={styles.closeButton} onClick={onClose} aria-label="Close Trailer">
            <X size={24} />
          </button>
        </div>
        <div className={styles.videoWrapper}>
          {trailerUrl ? (
            <iframe
              src={trailerUrl}
              title={`${movieTitle} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          ) : (
            <div className={styles.noVideo}>
              <p>Sorry, no trailer is available for this film.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
