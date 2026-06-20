import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMovies } from '../../context/MovieContext';
import { genresList, yearsList, languagesList } from '../../services/mockData';
import MovieCard from '../../components/MovieCard/MovieCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton';
import { Filter, RotateCcw } from 'lucide-react';
import styles from './Explore.module.css';

export default function Explore() {
  const { movies } = useMovies();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial values from SearchParams for URL direct-linking support
  const querySearch = searchParams.get('search') || '';
  const queryGenre = searchParams.get('genre') || 'All';
  const queryYear = searchParams.get('year') || 'All';
  const queryLanguage = searchParams.get('language') || 'All';
  const queryRating = searchParams.get('rating') || 'All';

  const [searchQuery, setSearchQuery] = useState(querySearch);
  const [genreFilter, setGenreFilter] = useState(queryGenre);
  const [yearFilter, setYearFilter] = useState(queryYear);
  const [langFilter, setLangFilter] = useState(queryLanguage);
  const [ratingFilter, setRatingFilter] = useState(queryRating);
  const [loading, setLoading] = useState(false);

  // Synchronize state when SearchParams change (e.g. clicking category link from Home Page)
  useEffect(() => {
    setSearchQuery(querySearch);
    setGenreFilter(queryGenre);
    setYearFilter(queryYear);
    setLangFilter(queryLanguage);
    setRatingFilter(queryRating);
  }, [querySearch, queryGenre, queryYear, queryLanguage, queryRating]);

  // Handle updates to search parameters in URL
  const updateParams = (newParams) => {
    const nextParams = {
      search: searchQuery,
      genre: genreFilter,
      year: yearFilter,
      language: langFilter,
      rating: ratingFilter,
      ...newParams
    };

    // Remove "All" or empty values to keep URL clean
    Object.keys(nextParams).forEach(key => {
      if (nextParams[key] === 'All' || nextParams[key] === '') {
        delete nextParams[key];
      }
    });

    setSearchParams(nextParams);
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    updateParams({ search: val });
  };

  const handleFilterChange = (filterName, value) => {
    if (filterName === 'genre') {
      setGenreFilter(value);
      updateParams({ genre: value });
    } else if (filterName === 'year') {
      setYearFilter(value);
      updateParams({ year: value });
    } else if (filterName === 'language') {
      setLangFilter(value);
      updateParams({ language: value });
    } else if (filterName === 'rating') {
      setRatingFilter(value);
      updateParams({ rating: value });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setGenreFilter('All');
    setYearFilter('All');
    setLangFilter('All');
    setRatingFilter('All');
    setSearchParams({});
  };

  // Filter movies
  const filteredMovies = movies.filter(movie => {
    // Search match (title, director, genres, cast)
    const matchesSearch = searchQuery.trim() === '' || 
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.director.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genres.some(g => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
      movie.cast.some(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesGenre = genreFilter === 'All' || movie.genres.includes(genreFilter);
    const matchesYear = yearFilter === 'All' || movie.year.toString() === yearFilter;
    const matchesLang = langFilter === 'All' || movie.language === langFilter;
    
    let matchesRating = true;
    if (ratingFilter !== 'All') {
      const minStars = parseFloat(ratingFilter);
      matchesRating = movie.rating >= minStars;
    }

    return matchesSearch && matchesGenre && matchesYear && matchesLang && matchesRating;
  });

  return (
    <div className={`container ${styles.explorePage}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Explore Films</h1>
        <p className={styles.subtitle}>Discover and filter through our curation of films</p>
      </div>

      {/* Filter Panels */}
      <div className={styles.exploreLayout}>
        <aside className={styles.filterSidebar}>
          <div className={styles.sidebarTitle}>
            <Filter size={18} />
            <span>Filters</span>
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Genre</label>
            <select
              value={genreFilter}
              onChange={(e) => handleFilterChange('genre', e.target.value)}
              className={styles.selectInput}
            >
              {genresList.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Release Year</label>
            <select
              value={yearFilter}
              onChange={(e) => handleFilterChange('year', e.target.value)}
              className={styles.selectInput}
            >
              {yearsList.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Language</label>
            <select
              value={langFilter}
              onChange={(e) => handleFilterChange('language', e.target.value)}
              className={styles.selectInput}
            >
              {languagesList.map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Minimum Rating</label>
            <select
              value={ratingFilter}
              onChange={(e) => handleFilterChange('rating', e.target.value)}
              className={styles.selectInput}
            >
              <option value="All">All Ratings</option>
              <option value="4.5">★ 4.5 and up</option>
              <option value="4.0">★ 4.0 and up</option>
              <option value="3.5">★ 3.5 and up</option>
              <option value="3.0">★ 3.0 and up</option>
            </select>
          </div>

          <button onClick={resetFilters} className={styles.resetButton}>
            <RotateCcw size={16} />
            <span>Reset Filters</span>
          </button>
        </aside>

        {/* Results grid */}
        <main className={styles.resultsMain}>
          <div className={styles.searchWrapper}>
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by title, director, cast, genre..."
            />
          </div>

          <div className={styles.resultsHeader}>
            <span className={styles.resultsCount}>{filteredMovies.length} movies found</span>
          </div>

          {loading ? (
            <LoadingSkeleton type="movie-grid" count={6} />
          ) : filteredMovies.length > 0 ? (
            <div className={styles.grid}>
              {filteredMovies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <h3>No films match your criteria</h3>
              <p>Try resetting filters or expanding your search queries.</p>
              <button onClick={resetFilters} className={styles.resetButtonEmpty}>
                Reset Search Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
