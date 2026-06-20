import React, { useState } from 'react';
import { Star } from 'lucide-react';
import styles from './RatingStars.module.css';

export default function RatingStars({ rating, setRating, interactive = false, size = 18 }) {
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (value) => {
    if (interactive && setRating) {
      setRating(value);
    }
  };

  const handleMouseEnter = (value) => {
    if (interactive) {
      setHoverRating(value);
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0);
    }
  };

  return (
    <div className={styles.starsContainer} onMouseLeave={handleMouseLeave}>
      {[1, 2, 3, 4, 5].map((starValue) => {
        const isFilled = interactive 
          ? (hoverRating ? starValue <= hoverRating : starValue <= rating)
          : starValue <= rating;

        return (
          <button
            key={starValue}
            type="button"
            className={`${styles.starButton} ${interactive ? styles.interactive : ''}`}
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => handleMouseEnter(starValue)}
            disabled={!interactive}
            aria-label={`Rate ${starValue} stars out of 5`}
          >
            <Star
              size={size}
              className={`${styles.starIcon} ${isFilled ? styles.filled : styles.empty}`}
            />
          </button>
        );
      })}
    </div>
  );
}
