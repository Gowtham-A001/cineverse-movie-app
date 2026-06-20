import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { 
  Film, Menu, X, Sun, Moon, LogIn, LogOut, 
  Compass, Activity, Bookmark, User, Search, Sparkles
} from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.navContainer}`}>
          {/* Logo */}
          <Link to="/" className={styles.logoLink}>
            <div className={styles.logo}>
              <Film className={styles.logoIcon} />
              <span className={styles.logoText}>Cine<span>Verse</span></span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav}>
            <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
              Home
            </NavLink>
            <NavLink to="/explore" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
              Explore
            </NavLink>
            <NavLink to="/tamil" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
              Tamil Cinema
            </NavLink>
            {currentUser && (
              <>
                <NavLink to="/diary" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
                  Diary
                </NavLink>
                <NavLink to="/watchlist" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
                  Watchlist
                </NavLink>
              </>
            )}
          </nav>

          {/* Search Bar */}
          <form className={styles.searchForm} onSubmit={handleSearchSubmit}>
            <input 
              type="text" 
              placeholder="Search movies..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchButton}>
              <Search size={18} />
            </button>
          </form>

          {/* Right Side Options */}
          <div className={styles.navRight}>
            <button 
              className={styles.themeToggle} 
              onClick={toggleTheme} 
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {currentUser ? (
              <div className={styles.userProfile}>
                <Link to={`/profile/${currentUser.username}`} className={styles.avatarLink}>
                  <img 
                    src={currentUser.avatar} 
                    alt={currentUser.username} 
                    className={styles.userAvatar}
                  />
                </Link>
                <button className={styles.logoutButton} onClick={logout} title="Log Out">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link to="/login" className={styles.loginButton}>
                <LogIn size={18} />
                <span>Sign In</span>
              </Link>
            )}

            {/* Mobile Menu Icon */}
            <button 
              className={styles.mobileMenuToggle} 
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {sidebarOpen && <div className={styles.overlay} onClick={closeSidebar} />}

      {/* Mobile Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <Film className={styles.logoIcon} />
            <span className={styles.logoText}>Cine<span>Verse</span></span>
          </div>
          <button className={styles.closeSidebar} onClick={closeSidebar} aria-label="Close Menu">
            <X size={24} />
          </button>
        </div>

        <form className={styles.sidebarSearch} onSubmit={handleSearchSubmit}>
          <input 
            type="text" 
            placeholder="Search movies..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            <Search size={18} />
          </button>
        </form>

        <nav className={styles.sidebarNav}>
          <NavLink to="/" onClick={closeSidebar} className={({ isActive }) => isActive ? `${styles.sidebarLink} ${styles.sidebarActive}` : styles.sidebarLink}>
            <Film size={20} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/explore" onClick={closeSidebar} className={({ isActive }) => isActive ? `${styles.sidebarLink} ${styles.sidebarActive}` : styles.sidebarLink}>
            <Compass size={20} />
            <span>Explore</span>
          </NavLink>
          <NavLink to="/tamil" onClick={closeSidebar} className={({ isActive }) => isActive ? `${styles.sidebarLink} ${styles.sidebarActive}` : styles.sidebarLink}>
            <Sparkles size={20} />
            <span>Tamil Cinema</span>
          </NavLink>
          {currentUser && (
            <>
              <NavLink to="/diary" onClick={closeSidebar} className={({ isActive }) => isActive ? `${styles.sidebarLink} ${styles.sidebarActive}` : styles.sidebarLink}>
                <Activity size={20} />
                <span>Diary</span>
              </NavLink>
              <NavLink to="/watchlist" onClick={closeSidebar} className={({ isActive }) => isActive ? `${styles.sidebarLink} ${styles.sidebarActive}` : styles.sidebarLink}>
                <Bookmark size={20} />
                <span>Watchlist & Favs</span>
              </NavLink>
              <NavLink to={`/profile/${currentUser.username}`} onClick={closeSidebar} className={({ isActive }) => isActive ? `${styles.sidebarLink} ${styles.sidebarActive}` : styles.sidebarLink}>
                <User size={20} />
                <span>Profile</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className={styles.sidebarFooter}>
          <button className={styles.sidebarThemeToggle} onClick={toggleTheme}>
            {theme === 'dark' ? (
              <>
                <Sun size={20} />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon size={20} />
                <span>Dark Mode</span>
              </>
            )}
          </button>

          {currentUser ? (
            <button className={styles.sidebarLogout} onClick={() => { logout(); closeSidebar(); }}>
              <LogOut size={20} />
              <span>Log Out</span>
            </button>
          ) : (
            <Link to="/login" onClick={closeSidebar} className={styles.sidebarLogin}>
              <LogIn size={20} />
              <span>Sign In / Sign Up</span>
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
