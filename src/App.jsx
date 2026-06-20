import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Providers
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { MovieProvider } from './context/MovieContext';
import { ToastProvider } from './context/ToastContext';

// Layout Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Pages
import Home from './pages/Home/Home';
import Explore from './pages/Explore/Explore';
import MovieDetail from './pages/MovieDetail/MovieDetail';
import Profile from './pages/Profile/Profile';
import Diary from './pages/Diary/Diary';
import Auth from './pages/Auth/Auth';
import Watchlist from './pages/Watchlist/Watchlist';
import TamilMovies from './pages/TamilMovies/TamilMovies';

// Styling
import './App.css';

function AppContent() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/tamil" element={<TamilMovies />} />
          <Route path="/login" element={<Auth />} />
          <Route path="*" element={
            <div style={{ padding: '6rem 2rem', textAlign: 'center' }}>
              <h2>Page Not Found</h2>
              <p>The page you are looking for does not exist.</p>
              <a href="/" style={{ color: 'var(--accent-color)', fontWeight: '600' }}>Return Home</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MovieProvider>
          <ToastProvider>
            <Router>
              <AppContent />
            </Router>
          </ToastProvider>
        </MovieProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
