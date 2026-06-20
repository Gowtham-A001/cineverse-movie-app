import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMovies } from '../../context/MovieContext';
import { useAuth } from '../../context/AuthContext';
import RatingStars from '../../components/RatingStars/RatingStars';
import { Activity, Clock, Check, Bookmark, Heart, Film, ArrowRight } from 'lucide-react';
import styles from './Diary.module.css';

export default function Diary() {
  const { diary } = useMovies();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className={`container ${styles.noUserScreen}`}>
        <Activity size={48} className={styles.noUserIcon} />
        <h2>Sign In to view activity feed</h2>
        <p>Keep a timeline of the movies you watch, rate, review, and add to watchlists.</p>
        <Link to="/login" className={styles.loginButton}>Sign In / Guest Pass</Link>
      </div>
    );
  }

  const formatTimestamp = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderIcon = (type) => {
    switch (type) {
      case 'watched':
        return <Check size={16} className={styles.watchedIcon} />;
      case 'reviewed':
        return <Film size={16} className={styles.reviewedIcon} />;
      case 'watchlist_add':
        return <Bookmark size={16} className={styles.watchlistIcon} />;
      case 'favorite_add':
        return <Heart size={16} className={styles.favoriteIcon} />;
      default:
        return <Clock size={16} className={styles.defaultIcon} />;
    }
  };

  const renderActionText = (type) => {
    switch (type) {
      case 'watched':
        return 'marked as watched';
      case 'reviewed':
        return 'reviewed';
      case 'watchlist_add':
        return 'added to watchlist';
      case 'favorite_add':
        return 'favorited';
      default:
        return 'interacted with';
    }
  };

  return (
    <div className={`container ${styles.diaryPage}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Activity Diary</h1>
        <p className={styles.subtitle}>Timeline of your actions, reviews, and watch history</p>
      </div>

      {diary.length > 0 ? (
        <div className={styles.timeline}>
          {diary.map((item) => (
            <div key={item.id} className={styles.timelineItem}>
              {/* Left Column: Date & Action Marker */}
              <div className={styles.timeColumn}>
                <span className={styles.timeText}>{formatTimestamp(item.timestamp)}</span>
                <div className={`${styles.actionMarker} ${styles[item.type]}`}>
                  {renderIcon(item.type)}
                </div>
              </div>

              {/* Right Column: Content Card */}
              <div className={styles.contentCard}>
                <div className={styles.cardHeader}>
                  <img 
                    src={item.moviePoster} 
                    alt={item.movieTitle} 
                    className={styles.moviePoster}
                    onClick={() => navigate(`/movie/${item.movieId}`)}
                  />
                  <div className={styles.cardHeaderInfo}>
                    <div className={styles.actionTextRow}>
                      <span className={styles.username}>{currentUser.username}</span>
                      <span className={styles.actionVerb}>{renderActionText(item.type)}</span>
                      <span 
                        className={styles.movieTitle}
                        onClick={() => navigate(`/movie/${item.movieId}`)}
                      >
                        {item.movieTitle}
                      </span>
                    </div>

                    {item.type === 'reviewed' && item.rating && (
                      <div className={styles.ratingRow}>
                        <RatingStars rating={item.rating} size={14} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Review contents if any */}
                {item.type === 'reviewed' && item.reviewText && (
                  <div className={styles.reviewSnippet}>
                    <p>"{item.reviewText}"</p>
                  </div>
                )}

                <div className={styles.cardFooter}>
                  <Link to={`/movie/${item.movieId}`} className={styles.viewLink}>
                    <span>View Movie details</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <Film size={48} className={styles.emptyIcon} />
          <h3>Your diary is currently empty</h3>
          <p>
            Start exploring movies, mark them as watched, write reviews, or add them to your watchlist to build your feed.
          </p>
          <Link to="/explore" className={styles.exploreBtn}>Explore Movies</Link>
        </div>
      )}
    </div>
  );
}
