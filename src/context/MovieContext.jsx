import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { mockMovies } from '../services/mockData';

const MovieContext = createContext();

export function MovieProvider({ children }) {
  // Store all movies (with default and custom reviews) in localStorage
  const [movies, setMovies] = useLocalStorage('cineverse-movies-db', mockMovies);
  
  // User lists
  const [watchlist, setWatchlist] = useLocalStorage('cineverse-watchlist', []);
  const [favorites, setFavorites] = useLocalStorage('cineverse-favorites', []);
  const [watched, setWatched] = useLocalStorage('cineverse-watched', []);
  
  // Activity / Diary log
  const [diary, setDiary] = useLocalStorage('cineverse-diary', [
    // Pre-populate some activities for high portfolio quality
    {
      id: "act-init-1",
      type: "reviewed",
      movieId: "dune-2",
      movieTitle: "Dune: Part Two",
      moviePoster: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?q=80&w=600&auto=format&fit=crop",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
      rating: 5,
      reviewText: "An absolute masterpiece of modern sci-fi cinema."
    },
    {
      id: "act-init-2",
      type: "watchlist_add",
      movieId: "oppenheimer",
      movieTitle: "Oppenheimer",
      moviePoster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    }
  ]);

  const logActivity = (type, movieId, movieTitle, moviePoster, extra = {}) => {
    const newActivity = {
      id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      movieId,
      movieTitle,
      moviePoster,
      timestamp: new Date().toISOString(),
      ...extra
    };
    setDiary(prev => [newActivity, ...prev]);
  };

  const toggleWatchlist = (movie) => {
    const isPresent = watchlist.includes(movie.id);
    if (isPresent) {
      setWatchlist(prev => prev.filter(id => id !== movie.id));
    } else {
      setWatchlist(prev => [...prev, movie.id]);
      logActivity('watchlist_add', movie.id, movie.title, movie.poster);
    }
  };

  const toggleFavorite = (movie) => {
    const isPresent = favorites.includes(movie.id);
    if (isPresent) {
      setFavorites(prev => prev.filter(id => id !== movie.id));
    } else {
      setFavorites(prev => [...prev, movie.id]);
      logActivity('favorite_add', movie.id, movie.title, movie.poster);
    }
  };

  const toggleWatched = (movie) => {
    const isPresent = watched.includes(movie.id);
    if (isPresent) {
      setWatched(prev => prev.filter(id => id !== movie.id));
    } else {
      setWatched(prev => [...prev, movie.id]);
      logActivity('watched', movie.id, movie.title, movie.poster);
    }
  };

  const addReview = (movieId, rating, reviewText, username, avatar) => {
    setMovies(prevMovies => {
      return prevMovies.map(movie => {
        if (movie.id === movieId) {
          const newReview = {
            id: `rev-${Date.now()}`,
            username,
            avatar,
            rating,
            content: reviewText,
            date: new Date().toISOString().split('T')[0],
            likes: 0,
            comments: []
          };
          
          const updatedReviews = [newReview, ...movie.reviews];
          // Calculate new average rating
          const totalRating = updatedReviews.reduce((sum, rev) => sum + rev.rating, 0);
          const newAvgRating = parseFloat((totalRating / updatedReviews.length).toFixed(1));
          
          // Log watched action & review action
          if (!watched.includes(movieId)) {
            setWatched(prev => [...prev, movieId]);
          }
          
          logActivity('reviewed', movie.id, movie.title, movie.poster, {
            rating,
            reviewText
          });

          return {
            ...movie,
            reviews: updatedReviews,
            rating: newAvgRating
          };
        }
        return movie;
      });
    });
  };

  const likeReview = (movieId, reviewId) => {
    setMovies(prevMovies => {
      return prevMovies.map(movie => {
        if (movie.id === movieId) {
          const updatedReviews = movie.reviews.map(rev => {
            if (rev.id === reviewId) {
              return { ...rev, likes: rev.likes + 1 };
            }
            return rev;
          });
          return { ...movie, reviews: updatedReviews };
        }
        return movie;
      });
    });
  };

  const commentOnReview = (movieId, reviewId, username, text) => {
    setMovies(prevMovies => {
      return prevMovies.map(movie => {
        if (movie.id === movieId) {
          const updatedReviews = movie.reviews.map(rev => {
            if (rev.id === reviewId) {
              const newComment = { username, text };
              return { ...rev, comments: [...rev.comments, newComment] };
            }
            return rev;
          });
          return { ...movie, reviews: updatedReviews };
        }
        return movie;
      });
    });
  };

  return (
    <MovieContext.Provider value={{
      movies,
      watchlist,
      favorites,
      watched,
      diary,
      toggleWatchlist,
      toggleFavorite,
      toggleWatched,
      addReview,
      likeReview,
      commentOnReview
    }}>
      {children}
    </MovieContext.Provider>
  );
}

export function useMovies() {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovies must be used within a MovieProvider');
  }
  return context;
}
