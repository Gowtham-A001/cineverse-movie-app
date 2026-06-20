import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMovies } from '../../context/MovieContext';
import { useAuth } from '../../context/AuthContext';
import MovieCard from '../../components/MovieCard/MovieCard';
import { Bookmark, Heart, Check, Film, Compass } from 'lucide-react';
import styles from './Watchlist.module.css';

export default function Watchlist() {
  const { currentUser } = useAuth();
  const { movies, watchlist, favorites, watched } = useMovies();
  const [activeTab, setActiveTab] = useState('watchlist'); // 'watchlist', 'favorites', or 'watched'

  if (!currentUser) {
    return (
      <div className={`container ${styles.noUserScreen}`}>
        <Bookmark size={48} className={styles.noUserIcon} />
        <h2>Sign In to view your lists</h2>
        <p>Save movies to watch later, mark your favorites, and track what you've seen.</p>
        <Link to="/login" className={styles.loginButton}>Sign In / Guest Pass</Link>
      </div>
    );
  }

  // Filter movies lists
  const watchlistMovies = movies.filter(m => watchlist.includes(m.id));
  const favoriteMovies = movies.filter(m => favorites.includes(m.id));
  const watchedMovies = movies.filter(m => watched.includes(m.id));

  const renderActiveList = () => {
    switch (activeTab) {
      case 'watchlist':
        return watchlistMovies;
      case 'favorites':
        return favoriteMovies;
      case 'watched':
        return watchedMovies;
      default:
        return [];
    }
  };

  const currentList = renderActiveList();

  const getEmptyStateContent = () => {
    switch (activeTab) {
      case 'watchlist':
        return {
          icon: <Bookmark size={48} className={styles.emptyIcon} />,
          title: "Your watchlist is empty",
          desc: "Add films you want to watch by clicking the Bookmark icon on any movie page."
        };
      case 'favorites':
        return {
          icon: <Heart size={48} className={styles.emptyIcon} />,
          title: "No favorite films yet",
          desc: "Share your love for movies! Click the Heart icon on any movie page to mark it as a favorite."
        };
      case 'watched':
        return {
          icon: <Check size={48} className={styles.emptyIcon} />,
          title: "No watched films logged",
          desc: "Track your film history! Mark movies as watched or write reviews to populate this list."
        };
      default:
        return {};
    }
  };

  const emptyState = getEmptyStateContent();

  return (
    <div className={`container ${styles.watchlistPage}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Film Collections</h1>
        <p className={styles.subtitle}>Track your watchlist, favorite films, and watch history</p>
      </div>

      {/* Tabs */}
      <div className={styles.tabsHeader}>
        <button
          className={`${styles.tabBtn} ${activeTab === 'watchlist' ? styles.activeTabBtn : ''}`}
          onClick={() => setActiveTab('watchlist')}
        >
          <Bookmark size={16} />
          <span>Watchlist ({watchlistMovies.length})</span>
        </button>

        <button
          className={`${styles.tabBtn} ${activeTab === 'favorites' ? styles.activeTabBtn : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          <Heart size={16} />
          <span>Favorites ({favoriteMovies.length})</span>
        </button>

        <button
          className={`${styles.tabBtn} ${activeTab === 'watched' ? styles.activeTabBtn : ''}`}
          onClick={() => setActiveTab('watched')}
        >
          <Check size={16} />
          <span>Watched ({watchedMovies.length})</span>
        </button>
      </div>

      {/* Movie Grid / Empty State */}
      <div className={styles.content}>
        {currentList.length > 0 ? (
          <div className={styles.movieGrid}>
            {currentList.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            {emptyState.icon}
            <h3>{emptyState.title}</h3>
            <p>{emptyState.desc}</p>
            <Link to="/explore" className={styles.exploreLink}>Browse Movies</Link>
          </div>
        )}
      </div>
    </div>
  );
}
