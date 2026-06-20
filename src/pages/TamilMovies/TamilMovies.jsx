import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMovies } from '../../context/MovieContext';
import { useToast } from '../../context/ToastContext';
import SearchBar from '../../components/SearchBar/SearchBar';
import RatingStars from '../../components/RatingStars/RatingStars';
import TrailerModal from '../../components/TrailerModal/TrailerModal';
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton';
import { Star, Play, Calendar, Clock, Film, Award, Heart, Share2, Eye } from 'lucide-react';
import styles from './TamilMovies.module.css';

export default function TamilMovies() {
  const { movies, watchlist, favorites, toggleWatchlist, toggleFavorite } = useMovies();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [searchVal, setSearchVal] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [sortBy, setSortBy] = useState('popularity'); // 'popularity' or 'rating'

  // Modal Trailer states
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [activeTrailerUrl, setActiveTrailerUrl] = useState('');
  const [activeMovieTitle, setActiveMovieTitle] = useState('');

  // Extract Tamil movies
  const tamilMovies = movies.filter(m => m.language === 'Tamil');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleSearchChange = (e) => {
    setSearchVal(e.target.value);
  };

  const openTrailer = (e, movie) => {
    e.preventDefault();
    e.stopPropagation();
    // Add autoplay parameter to YouTube embed
    const autoplayUrl = movie.trailerUrl ? `${movie.trailerUrl}?autoplay=1` : '';
    setActiveTrailerUrl(autoplayUrl);
    setActiveMovieTitle(movie.title);
    setTrailerOpen(true);
  };

  const handleShare = (e, movie) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/movie/${movie.id}`;
    navigator.clipboard.writeText(url)
      .then(() => showToast(`Link for "${movie.title}" copied!`, 'success'))
      .catch(() => showToast('Failed to copy link', 'error'));
  };

  // Filter and Sort movies
  const filteredMovies = tamilMovies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchVal.toLowerCase()) ||
      movie.director.toLowerCase().includes(searchVal.toLowerCase()) ||
      movie.cast.some(c => c.name.toLowerCase().includes(searchVal.toLowerCase()));

    const matchesGenre = selectedGenre === 'All' || movie.genres.includes(selectedGenre);
    const matchesYear = selectedYear === 'All' || movie.year.toString() === selectedYear;
    
    let matchesRating = true;
    if (selectedRating !== 'All') {
      matchesRating = movie.rating >= parseFloat(selectedRating);
    }

    return matchesSearch && matchesGenre && matchesYear && matchesRating;
  }).sort((a, b) => {
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    } else {
      // Popularity (based on number of reviews and average rating)
      return b.reviews.length - a.reviews.length || b.rating - a.rating;
    }
  });

  // Derived sections
  const trendingMovies = [...tamilMovies]
    .sort((a, b) => b.reviews.length - a.reviews.length)
    .slice(0, 6);

  const topRatedMovies = [...tamilMovies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  // Metadata for filter dropdowns
  const genres = ['All', ...new Set(tamilMovies.flatMap(m => m.genres))].sort();
  const years = ['All', ...new Set(tamilMovies.map(m => m.year.toString()))].sort((a, b) => b - a);

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '2.5rem' }}>
        <LoadingSkeleton type="movie-detail" />
      </div>
    );
  }

  return (
    <div className={`container ${styles.tamilPage}`}>
      
      {/* Cinematic Red & Black Hero Header */}
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.tagline}>KOLlYWOOD SELECTION</span>
          <h1 className={styles.heroTitle}>Tamil Cinema</h1>
          <p className={styles.heroDesc}>
            Dive into the finest stories, epic music, and raw action of Kollywood. Watch trailers, save favorites, write reviews, and track your cinematic journey.
          </p>
        </div>
      </section>

      {/* Trending Tamil Movies Carousel (Netflix style) */}
      <section className={styles.carouselSection}>
        <h2 className={styles.sectionHeader}>Trending in Tamil Cinema</h2>
        <div className="carousel-container">
          {trendingMovies.map(movie => (
            <div key={movie.id} className={styles.trendingCard} onClick={() => navigate(`/movie/${movie.id}`)}>
              <img src={movie.poster} alt={movie.title} className={styles.trendingPoster} loading="lazy" />
              <div className={styles.trendingOverlay}>
                <h3 className={styles.trendingTitle}>{movie.title}</h3>
                <div className={styles.trendingMeta}>
                  <Star size={12} className={styles.starIcon} />
                  <span>{movie.rating.toFixed(1)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top-Rated Tamil Section */}
      <section className={styles.carouselSection}>
        <h2 className={styles.sectionHeader}>Top Rated Masterpieces</h2>
        <div className="carousel-container">
          {topRatedMovies.map(movie => (
            <div key={movie.id} className={styles.trendingCard} onClick={() => navigate(`/movie/${movie.id}`)}>
              <img src={movie.poster} alt={movie.title} className={styles.trendingPoster} loading="lazy" />
              <div className={styles.trendingOverlay}>
                <h3 className={styles.trendingTitle}>{movie.title}</h3>
                <div className={styles.trendingMeta}>
                  <Star size={12} className={styles.starIcon} />
                  <span>{movie.rating.toFixed(1)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Discover & Interactive Filters */}
      <section className={styles.discoverSection}>
        <h2 className={styles.sectionHeader}>Discover All Tamil Films</h2>
        
        {/* Advanced Filter Panel */}
        <div className={styles.filterPanel}>
          <div className={styles.searchBox}>
            <SearchBar 
              value={searchVal}
              onChange={handleSearchChange}
              placeholder="Search by title, director, cast..."
            />
          </div>

          <div className={styles.filtersRow}>
            <div className={styles.filterItem}>
              <label>Genre</label>
              <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)} className={styles.selectInput}>
                {genres.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div className={styles.filterItem}>
              <label>Year</label>
              <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className={styles.selectInput}>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>

            <div className={styles.filterItem}>
              <label>IMDb Rating</label>
              <select value={selectedRating} onChange={(e) => setSelectedRating(e.target.value)} className={styles.selectInput}>
                <option value="All">All Ratings</option>
                <option value="4.7">★ 4.7 & Up</option>
                <option value="4.5">★ 4.5 & Up</option>
                <option value="4.0">★ 4.0 & Up</option>
              </select>
            </div>

            <div className={styles.filterItem}>
              <label>Sort By</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={styles.selectInput}>
                <option value="popularity">Popularity</option>
                <option value="rating">IMDb Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Detailed Netflix/Letterboxd Card Grid */}
        <div className={styles.detailedGrid}>
          {filteredMovies.length > 0 ? (
            filteredMovies.map(movie => {
              const isFav = favorites.includes(movie.id);
              return (
                <div key={movie.id} className={styles.detailCard} onClick={() => navigate(`/movie/${movie.id}`)}>
                  {/* Poster Left */}
                  <div className={styles.cardPosterContainer}>
                    <img src={movie.poster} alt={movie.title} className={styles.cardPoster} loading="lazy" />
                    <div className={styles.posterHoverPlay}>
                      <button className={styles.playIconButton} onClick={(e) => openTrailer(e, movie)}>
                        <Play size={24} fill="#fff" />
                      </button>
                    </div>
                  </div>

                  {/* Details Right */}
                  <div className={styles.cardInfo}>
                    <div className={styles.cardHeaderRow}>
                      <h3 className={styles.movieTitle}>{movie.title}</h3>
                      <div className={styles.ratingBox}>
                        <Star size={14} className={styles.starIcon} />
                        <span>{movie.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <div className={styles.cardMetaRow}>
                      <span className={styles.metaBadge}><Calendar size={12} /> {movie.year}</span>
                      <span className={styles.metaBadge}><Clock size={12} /> {movie.runtime}</span>
                    </div>

                    <div className={styles.genreChipsRow}>
                      {movie.genres.map(g => (
                        <span key={g} className={styles.genreLabel}>{g}</span>
                      ))}
                    </div>

                    <p className={styles.synopsisSnippet}>{movie.synopsis}</p>

                    <div className={styles.creditsRow}>
                      <span className={styles.creditItem}><strong>Director:</strong> {movie.director}</span>
                      <span className={styles.creditItem}><strong>Cast:</strong> {movie.cast.map(c => c.name).join(', ')}</span>
                    </div>

                    {/* Card Action Buttons */}
                    <div className={styles.cardActionsRow} onClick={(e) => e.stopPropagation()}>
                      <button className={styles.watchTrailerBtn} onClick={(e) => openTrailer(e, movie)}>
                        <Play size={14} fill="currentColor" />
                        <span>Watch Trailer</span>
                      </button>

                      <button 
                        className={`${styles.iconActionButton} ${isFav ? styles.activeFav : ''}`}
                        onClick={() => { toggleFavorite(movie); showToast(isFav ? 'Removed from favorites' : 'Added to favorites!', 'info'); }}
                        title="Add to Favorites"
                      >
                        <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                      </button>

                      <button className={styles.iconActionButton} onClick={(e) => handleShare(e, movie)} title="Share movie link">
                        <Share2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className={styles.emptyState}>
              <Film size={40} />
              <h3>No Tamil movies match your query</h3>
              <p>Try resetting filters or expanding search terms.</p>
              <button 
                onClick={() => { setSearchVal(''); setSelectedGenre('All'); setSelectedYear('All'); setSelectedRating('All'); }} 
                className={styles.resetButton}
              >
                Clear Search & Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Trailer Modal Popup */}
      <TrailerModal 
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        trailerUrl={activeTrailerUrl}
        movieTitle={activeMovieTitle}
      />
    </div>
  );
}
