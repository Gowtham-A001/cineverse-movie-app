import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import styles from './MovieCard.module.css';

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className={styles.cardLink}>
      <div className={styles.card}>
        <div className={styles.posterContainer}>
          <img 
            src={movie.poster} 
            alt={movie.title} 
            className={styles.posterImage}
            loading="lazy"
          />
          <div className={styles.overlay}>
            <div className={styles.ratingInfo}>
              <Star size={16} className={styles.starIcon} />
              <span className={styles.ratingText}>{movie.rating.toFixed(1)}</span>
            </div>
            <div className={styles.genres}>
              {movie.genres.slice(0, 2).map((g, idx) => (
                <span key={idx} className={styles.genreChip}>{g}</span>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.movieInfo}>
          <h3 className={styles.movieTitle}>{movie.title}</h3>
          <span className={styles.movieYear}>{movie.year}</span>
        </div>
      </div>
    </Link>
  );
}
