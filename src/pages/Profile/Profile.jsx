import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMovies } from '../../context/MovieContext';
import { useToast } from '../../context/ToastContext';
import { genresList } from '../../services/mockData';
import MovieCard from '../../components/MovieCard/MovieCard';
import { Edit2, Save, X, User, Film, Award, Star, Compass } from 'lucide-react';
import styles from './Profile.module.css';

export default function Profile() {
  const { currentUser, updateProfile } = useAuth();
  const { movies, watchlist, favorites, watched } = useMovies();
  const { showToast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('favorites'); // 'favorites' or 'watchlist'

  // Edit fields state
  const [editUsername, setEditUsername] = useState(currentUser?.username || '');
  const [editBio, setEditBio] = useState(currentUser?.bio || '');
  const [editAvatar, setEditAvatar] = useState(currentUser?.avatar || '');
  const [editFavGenres, setEditFavGenres] = useState(currentUser?.favoriteGenres || []);

  if (!currentUser) {
    return (
      <div className={`container ${styles.noUserScreen}`}>
        <Film size={48} className={styles.noUserIcon} />
        <h2>Log In to View Profile</h2>
        <p>Your ratings, reviews, watchlist, and stats will be tracked here.</p>
        <a href="/login" className={styles.loginButton}>Sign In / Guest Pass</a>
      </div>
    );
  }

  // Derive Statistics
  const totalWatched = watched.length;
  
  // Count user's reviews
  const userReviews = movies.flatMap(movie => 
    movie.reviews
      .filter(rev => rev.username === currentUser.username)
      .map(rev => ({ ...rev, movieTitle: movie.title, movieId: movie.id }))
  );
  
  const totalReviews = userReviews.length;

  const averageRating = totalReviews > 0
    ? (userReviews.reduce((sum, rev) => sum + rev.rating, 0) / totalReviews).toFixed(1)
    : '0.0';

  // Get user's favorites & watchlist movie objects
  const favoriteMoviesList = movies.filter(m => favorites.includes(m.id));
  const watchlistMoviesList = movies.filter(m => watchlist.includes(m.id));

  // Genre selection handler for profile edits
  const handleGenreToggle = (genre) => {
    if (editFavGenres.includes(genre)) {
      setEditFavGenres(prev => prev.filter(g => g !== genre));
    } else {
      if (editFavGenres.length >= 3) {
        showToast('You can select a maximum of 3 favorite genres.', 'info');
        return;
      }
      setEditFavGenres(prev => [...prev, genre]);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editUsername.trim()) {
      showToast('Username cannot be empty.', 'error');
      return;
    }

    updateProfile({
      username: editUsername.trim(),
      bio: editBio.trim(),
      avatar: editAvatar.trim(),
      favoriteGenres: editFavGenres
    });

    setIsEditing(false);
    showToast('Profile updated!', 'success');
  };

  const handleCancel = () => {
    setEditUsername(currentUser.username);
    setEditBio(currentUser.bio);
    setEditAvatar(currentUser.avatar);
    setEditFavGenres(currentUser.favoriteGenres);
    setIsEditing(false);
  };

  return (
    <div className={`container ${styles.profilePage}`}>
      {/* Profile Header */}
      <section className={styles.profileHeader}>
        <div className={styles.avatarWrapper}>
          <img src={currentUser.avatar} alt={currentUser.username} className={styles.avatar} />
        </div>

        <div className={styles.profileMeta}>
          <div className={styles.nameRow}>
            <h1 className={styles.username}>{currentUser.username}</h1>
            {!isEditing && (
              <button onClick={() => setIsEditing(true)} className={styles.editButton}>
                <Edit2 size={16} />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
          <p className={styles.bio}>{currentUser.bio || 'No bio written yet.'}</p>
          <span className={styles.memberSince}>Member since: {currentUser.joinedDate}</span>
          
          {currentUser.favoriteGenres.length > 0 && (
            <div className={styles.favoriteGenresRow}>
              <span className={styles.genreLabel}>Favorite Genres:</span>
              <div className={styles.genres}>
                {currentUser.favoriteGenres.map(genre => (
                  <span key={genre} className={styles.genreBadge}>{genre}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Edit Form Modal/Dropdown overlay */}
      {isEditing && (
        <div className={styles.editModalOverlay}>
          <div className={styles.editModal}>
            <div className={styles.modalHeader}>
              <h3>Edit Profile Details</h3>
              <button onClick={handleCancel} className={styles.closeModal} aria-label="Cancel profile edit"><X size={20} /></button>
            </div>
            
            <form onSubmit={handleSave} className={styles.editForm}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Username</label>
                <input 
                  type="text" 
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Avatar URL</label>
                <input 
                  type="text" 
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Short Bio</label>
                <textarea 
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows="3"
                  className={styles.formTextarea}
                ></textarea>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Favorite Genres (Max 3)</label>
                <div className={styles.genreSelectorGrid}>
                  {genresList.filter(g => g !== 'All').map(genre => {
                    const isSelected = editFavGenres.includes(genre);
                    return (
                      <button
                        key={genre}
                        type="button"
                        className={`${styles.genreSelectorBtn} ${isSelected ? styles.selectedGenreBtn : ''}`}
                        onClick={() => handleGenreToggle(genre)}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.modalActions}>
                <button type="button" onClick={handleCancel} className={styles.cancelFormBtn}>
                  Cancel
                </button>
                <button type="submit" className={styles.saveFormBtn}>
                  <Save size={16} />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Statistics Section */}
      <section className={styles.statsSection}>
        <div className={styles.statCard}>
          <Film className={styles.statIcon} size={24} />
          <span className={styles.statValue}>{totalWatched}</span>
          <span className={styles.statLabel}>Films Watched</span>
        </div>

        <div className={styles.statCard}>
          <Award className={styles.statIcon} size={24} />
          <span className={styles.statValue}>{totalReviews}</span>
          <span className={styles.statLabel}>Reviews Posted</span>
        </div>

        <div className={styles.statCard}>
          <Star className={styles.statIcon} size={24} />
          <span className={styles.statValue}>{averageRating}</span>
          <span className={styles.statLabel}>Average Rating</span>
        </div>
      </section>

      {/* Tabs Layout */}
      <section className={styles.listsSection}>
        <div className={styles.tabsHeader}>
          <button
            className={`${styles.tabBtn} ${activeTab === 'favorites' ? styles.activeTabBtn : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            Favorite Films ({favoriteMoviesList.length})
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'watchlist' ? styles.activeTabBtn : ''}`}
            onClick={() => setActiveTab('watchlist')}
          >
            Watchlist ({watchlistMoviesList.length})
          </button>
        </div>

        <div className={styles.tabContent}>
          {activeTab === 'favorites' ? (
            favoriteMoviesList.length > 0 ? (
              <div className={styles.movieGrid}>
                {favoriteMoviesList.map(movie => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <Star size={36} className={styles.emptyIcon} />
                <h4>No Favorite Films</h4>
                <p>Click the Heart icon on any movie detail page to add it to your favorites.</p>
                <a href="/explore" className={styles.exploreLink}>Explore Movies</a>
              </div>
            )
          ) : (
            watchlistMoviesList.length > 0 ? (
              <div className={styles.movieGrid}>
                {watchlistMoviesList.map(movie => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <Compass size={36} className={styles.emptyIcon} />
                <h4>Watchlist is empty</h4>
                <p>Build a list of movies you want to watch. Click the Bookmark icon on any movie detail page.</p>
                <a href="/explore" className={styles.exploreLink}>Explore Movies</a>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
