import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMovies } from '../../context/MovieContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { 
  Star, Play, Bookmark, Heart, Check, Clock, Globe, User, 
  MessageSquare, ChevronRight, MessageCircle, Share2
} from 'lucide-react';
import TrailerModal from '../../components/TrailerModal/TrailerModal';
import ReviewCard from '../../components/ReviewCard/ReviewCard';
import RatingStars from '../../components/RatingStars/RatingStars';
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton';
import styles from './MovieDetail.module.css';

export default function MovieDetail() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  
  const { 
    movies, watchlist, favorites, watched, 
    toggleWatchlist, toggleFavorite, toggleWatched, addReview 
  } = useMovies();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [sortBy, setSortBy] = useState('likes'); // 'likes' or 'recent'
  
  // Review form states
  const [userRating, setUserRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    // Find movie details
    const foundMovie = movies.find(m => m.id === id);
    setMovie(foundMovie);
    setLoading(false);
  }, [id, movies]);

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '2rem' }}>
        <LoadingSkeleton type="movie-detail" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className={`container ${styles.notFound}`}>
        <h2>Film Not Found</h2>
        <p>The film you are searching for does not exist in our catalog.</p>
        <Link to="/" className={styles.backButton}>Back to Home</Link>
      </div>
    );
  }

  // Derived states
  const isWatchlisted = watchlist.includes(movie.id);
  const isFavorited = favorites.includes(movie.id);
  const isWatched = watched.includes(movie.id);

  // Sorting reviews
  const sortedReviews = [...movie.reviews].sort((a, b) => {
    if (sortBy === 'likes') {
      return b.likes - a.likes;
    } else {
      return new Date(b.date) - new Date(a.date);
    }
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      showToast('You must be logged in to leave a review.', 'info');
      return;
    }
    if (!reviewText.trim()) {
      showToast('Please type a review before submitting.', 'info');
      return;
    }

    addReview(
      movie.id,
      userRating,
      reviewText.trim(),
      currentUser.username,
      currentUser.avatar
    );

    setReviewText('');
    showToast('Review shared successfully!', 'success');
  };

  return (
    <div className={styles.detailPage}>
      {/* Cinematic Backdrop Banner */}
      <div 
        className={styles.backdrop} 
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(20, 24, 28, 0.3), rgba(20, 24, 28, 0.95)), url(${movie.backdrop})` }}
      >
        <div className={styles.backdropOverlay}></div>
      </div>

      {/* Main Content Layout */}
      <div className={`container ${styles.contentWrapper}`}>
        {/* Left Column: Poster & Actions */}
        <aside className={styles.leftColumn}>
          <div className={styles.posterWrapper}>
            <img src={movie.poster} alt={movie.title} className={styles.poster} />
            <button className={styles.trailerPlayOverlay} onClick={() => setTrailerOpen(true)}>
              <Play size={32} fill="#fff" />
              <span>Play Trailer</span>
            </button>
          </div>

          {/* User Operations / Action Panel */}
          <div className={styles.actionPanel}>
            <button 
              className={`${styles.actionItem} ${isWatched ? styles.activeAction : ''}`}
              onClick={() => { toggleWatched(movie); showToast(isWatched ? 'Removed from watched' : 'Marked as watched!', 'info'); }}
            >
              <Check size={18} />
              <span>{isWatched ? 'Watched' : 'Mark as Watched'}</span>
            </button>

            <button 
              className={`${styles.actionItem} ${isWatchlisted ? styles.activeAction : ''}`}
              onClick={() => { toggleWatchlist(movie); showToast(isWatchlisted ? 'Removed from Watchlist' : 'Added to Watchlist!', 'success'); }}
            >
              <Bookmark size={18} />
              <span>{isWatchlisted ? 'Watchlist' : 'Watchlist'}</span>
            </button>

            <button 
              className={`${styles.actionItem} ${isFavorited ? styles.activeAction : ''}`}
              onClick={() => { toggleFavorite(movie); showToast(isFavorited ? 'Removed from Favorites' : 'Liked film!', 'success'); }}
            >
              <Heart size={18} className={isFavorited ? styles.heartFilled : ''} />
              <span>{isFavorited ? 'Favorite' : 'Add to Favorites'}</span>
            </button>

            <button 
              className={styles.actionItem}
              onClick={() => {
                const url = window.location.href;
                navigator.clipboard.writeText(url)
                  .then(() => showToast('Share link copied to clipboard!', 'success'))
                  .catch(() => showToast('Failed to copy share link', 'error'));
              }}
            >
              <Share2 size={18} />
              <span>Share Movie</span>
            </button>
          </div>

          {/* Quick info specs */}
          <div className={styles.quickSpecs}>
            <div className={styles.specItem}>
              <Clock size={16} />
              <span>{movie.runtime}</span>
            </div>
            <div className={styles.specItem}>
              <Globe size={16} />
              <span>{movie.language}</span>
            </div>
          </div>
        </aside>

        {/* Right Column: Information & Reviews */}
        <main className={styles.rightColumn}>
          {/* Header Title Info */}
          <div className={styles.headerInfo}>
            <h1 className={styles.title}>{movie.title}</h1>
            <div className={styles.metaRow}>
              <span className={styles.year}>{movie.year}</span>
              <span className={styles.divider}>•</span>
              <span className={styles.director}>Directed by {movie.director}</span>
            </div>

            {/* Rating Stars Summary */}
            <div className={styles.ratingSummary}>
              <RatingStars rating={movie.rating} size={20} />
              <span className={styles.ratingNumber}>{movie.rating.toFixed(1)} / 5.0</span>
            </div>
          </div>

          {/* Genre Chips */}
          <div className={styles.genreList}>
            {movie.genres.map(genre => (
              <Link key={genre} to={`/explore?genre=${genre}`} className={styles.genreChip}>
                {genre}
              </Link>
            ))}
          </div>

          {/* Synopsis */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Synopsis</h3>
            <p className={styles.synopsis}>{movie.synopsis}</p>
          </section>

          {/* Cast */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Cast</h3>
            <div className={styles.castList}>
              {movie.cast.map((actor, idx) => (
                <div key={idx} className={styles.castCard}>
                  <div className={styles.castAvatar}>
                    <User size={20} className={styles.castIcon} />
                  </div>
                  <div className={styles.castNames}>
                    <span className={styles.actorName}>{actor.name}</span>
                    <span className={styles.characterName}>{actor.character}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Log / Add Review Form */}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Share Your Review</h3>
            {currentUser ? (
              <form onSubmit={handleReviewSubmit} className={styles.reviewForm}>
                <div className={styles.formRatingRow}>
                  <span>Your Rating:</span>
                  <RatingStars rating={userRating} setRating={setUserRating} interactive={true} size={22} />
                </div>
                <div className={styles.textareaWrapper}>
                  <textarea
                    placeholder={`Write a review for ${movie.title}...`}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    rows="4"
                    className={styles.textarea}
                  ></textarea>
                </div>
                <button type="submit" className={styles.submitReviewButton}>
                  Post Review
                </button>
              </form>
            ) : (
              <div className={styles.loginPrompt}>
                <MessageCircle size={24} className={styles.promptIcon} />
                <p>
                  Want to log, rate, or review this film? 
                  <Link to="/login" className={styles.loginLink}> Sign In</Link> or log in as a Guest.
                </p>
              </div>
            )}
          </section>

          {/* Reviews List */}
          <section className={styles.section}>
            <div className={styles.reviewsListHeader}>
              <h3 className={styles.sectionTitle}>Reviews</h3>
              <div className={styles.sortControls}>
                <span>Sort by:</span>
                <button 
                  className={`${styles.sortButton} ${sortBy === 'likes' ? styles.activeSort : ''}`}
                  onClick={() => setSortBy('likes')}
                >
                  Popularity
                </button>
                <button 
                  className={`${styles.sortButton} ${sortBy === 'recent' ? styles.activeSort : ''}`}
                  onClick={() => setSortBy('recent')}
                >
                  Recency
                </button>
              </div>
            </div>

            <div className={styles.reviewsFeed}>
              {sortedReviews.length > 0 ? (
                sortedReviews.map(review => (
                  <ReviewCard key={review.id} review={review} movieId={movie.id} />
                ))
              ) : (
                <div className={styles.noReviews}>
                  <MessageSquare size={36} />
                  <p>No reviews have been posted for this movie yet. Be the first to add yours!</p>
                </div>
              )}
            </div>
          </section>

          {/* Similar Movies Recommendation */}
          {movies.filter(m => m.id !== movie.id && m.language === movie.language && m.genres.some(g => movie.genres.includes(g))).length > 0 && (
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Similar Movies</h3>
              <div className={styles.similarMoviesGrid}>
                {movies
                  .filter(m => m.id !== movie.id && m.language === movie.language && m.genres.some(g => movie.genres.includes(g)))
                  .slice(0, 5)
                  .map(simMovie => (
                    <Link key={simMovie.id} to={`/movie/${simMovie.id}`} className={styles.similarMovieCard}>
                      <img src={simMovie.poster} alt={simMovie.title} className={styles.similarMoviePoster} />
                      <span className={styles.similarMovieTitle}>{simMovie.title}</span>
                    </Link>
                  ))}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Trailer Modal */}
      <TrailerModal 
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        trailerUrl={movie.trailerUrl}
        movieTitle={movie.title}
      />
    </div>
  );
}
