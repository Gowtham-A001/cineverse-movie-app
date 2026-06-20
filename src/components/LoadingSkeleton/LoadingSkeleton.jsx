import React from 'react';
import styles from './LoadingSkeleton.module.css';

export default function LoadingSkeleton({ type = 'movie-grid', count = 4 }) {
  if (type === 'movie-grid') {
    return (
      <div className={styles.gridContainer}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className={styles.cardSkeleton}>
            <div className={`${styles.posterSkeleton} animate-pulse`}></div>
            <div className={styles.infoSkeleton}>
              <div className={`${styles.titleSkeleton} animate-pulse`}></div>
              <div className={`${styles.yearSkeleton} animate-pulse`}></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'movie-detail') {
    return (
      <div className={styles.detailSkeleton}>
        <div className={`${styles.backdropSkeleton} animate-pulse`}></div>
        <div className={`container ${styles.detailContentSkeleton}`}>
          <div className={`${styles.largePosterSkeleton} animate-pulse`}></div>
          <div className={styles.textSkeletonGroup}>
            <div className={`${styles.lineLongSkeleton} animate-pulse`}></div>
            <div className={`${styles.lineMediumSkeleton} animate-pulse`}></div>
            <div className={`${styles.lineShortSkeleton} animate-pulse`}></div>
            <div className={`${styles.lineParagraphSkeleton} animate-pulse`}></div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
