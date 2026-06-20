import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMovies } from '../../context/MovieContext';
import { genresList } from '../../services/mockData';
import { Star, Play, Compass, ArrowRight } from 'lucide-react';
import MovieCard from '../../components/MovieCard/MovieCard';
import ReviewCard from '../../components/ReviewCard/ReviewCard';
import TrailerModal from '../../components/TrailerModal/TrailerModal';
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton';
import SearchBar from '../../components/SearchBar/SearchBar';
import styles from './Home.module.css';

export default function Home() {
  const { movies } = useMovies();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  
  // Infinite Scroll simulation
  const [visibleMoviesCount, setVisibleMoviesCount] = useState(4);
  const [isFetching, setIsFetching] = useState(false);

  // Featured Movie (Dune: Part Two)
  const featuredMovie = movies.find(m => m.id === 'dune-2') || movies[0];

  useEffect(() => {
    // Simulate initial loading state
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  // Filter movies for grid based on category chip selection
  const filteredMovies = selectedGenre === 'All' 
    ? movies 
    : movies.filter(m => m.genres.includes(selectedGenre));

  // Simulated Load More
  const loadMoreMovies = () => {
    if (visibleMoviesCount >= filteredMovies.length) return;
    setIsFetching(true);
    setTimeout(() => {
      setVisibleMoviesCount(prev => Math.min(prev + 4, filteredMovies.length));
      setIsFetching(false);
    }, 600);
  };

  // Extract top reviews from all movies for "Popular Reviews" section
  const popularReviews = movies
    .flatMap(m => m.reviews.map(r => ({ ...r, movieId: m.id, movieTitle: m.title })))
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3);

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '2rem' }}>
        <LoadingSkeleton type="movie-detail" />
      </div>
    );
  }

  return (
    <div className={styles.homeContainer}>
      {/* Hero Section */}
      <section className={styles.hero} style={{ backgroundImage: `linear-gradient(to bottom, rgba(20, 24, 28, 0.4), rgba(20, 24, 28, 0.95)), url(${featuredMovie.backdrop})` }}>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <span className={styles.featuredBadge}>Featured Film</span>
            <h1 className={styles.heroTitle}>{featuredMovie.title}</h1>
            <div className={styles.heroMeta}>
              <span className={styles.heroYear}>{featuredMovie.year}</span>
              <span className={styles.heroRuntime}>{featuredMovie.runtime}</span>
              <div className={styles.heroRating}>
                <Star size={16} className={styles.starIcon} />
                <span>{featuredMovie.rating.toFixed(1)}</span>
              </div>
            </div>
            <p className={styles.heroSynopsis}>{featuredMovie.synopsis}</p>
            
            <div className={styles.heroActions}>
              <button className={styles.primaryButton} onClick={() => navigate(`/movie/${featuredMovie.id}`)}>
                View Details
              </button>
              <button className={styles.secondaryButton} onClick={() => setTrailerOpen(true)}>
                <Play size={18} fill="currentColor" />
                <span>Watch Trailer</span>
              </button>
            </div>
          </div>
          
          <div className={styles.heroPosterWrapper}>
            <img src={featuredMovie.poster} alt={featuredMovie.title} className={styles.heroPoster} />
          </div>
        </div>
      </section>

      <div className="container">
        {/* Search & Explore Floating Bar */}
        <div className={styles.searchBarWrapper}>
          <SearchBar 
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onSubmit={handleSearchSubmit}
            placeholder="Search movies by title, director, cast..."
          />
        </div>

        {/* Trending Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Trending Films</h2>
            <button className={styles.textLink} onClick={() => navigate('/explore')}>
              <span>View All</span>
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="carousel-container">
            {movies.slice(0, 6).map(movie => (
              <div key={movie.id} className={styles.carouselItem}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </section>

        {/* Grid & Popular Reviews Split Section */}
        <div className={styles.mainLayout}>
          {/* Movie Grid Column */}
          <div className={styles.gridColumn}>
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Discover Movies</h2>
              </div>
              
              {/* Category Chips */}
              <div className={styles.categoryChips}>
                {genresList.slice(0, 6).map(genre => (
                  <button
                    key={genre}
                    className={`${styles.chip} ${selectedGenre === genre ? styles.activeChip : ''}`}
                    onClick={() => { setSelectedGenre(genre); setVisibleMoviesCount(4); }}
                  >
                    {genre}
                  </button>
                ))}
              </div>

              {/* Dynamic Grid */}
              <div className={styles.movieGrid}>
                {filteredMovies.slice(0, visibleMoviesCount).map(movie => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>

              {/* Infinite Scroll Load More Trigger */}
              {visibleMoviesCount < filteredMovies.length && (
                <div className={styles.loadMoreContainer}>
                  <button 
                    onClick={loadMoreMovies} 
                    className={styles.loadMoreButton}
                    disabled={isFetching}
                  >
                    {isFetching ? 'Loading more films...' : 'Load More Movies'}
                  </button>
                </div>
              )}
            </section>
          </div>

          {/* Popular Reviews Sidebar */}
          <div className={styles.sidebarColumn}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Popular Reviews</h2>
              <div className={styles.reviewsList}>
                {popularReviews.map(review => (
                  <div key={review.id} className={styles.reviewWrapper}>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewMovieTitle} onClick={() => navigate(`/movie/${review.movieId}`)}>
                        {review.movieTitle}
                      </span>
                    </div>
                    <ReviewCard review={review} movieId={review.movieId} />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Trailer Popup */}
      <TrailerModal 
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
        trailerUrl={featuredMovie.trailerUrl}
        movieTitle={featuredMovie.title}
      />
    </div>
  );
}
