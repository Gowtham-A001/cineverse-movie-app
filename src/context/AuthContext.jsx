import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useLocalStorage('cineverse-user', null);

  const login = (email, password) => {
    // Simulated validation and success
    const username = email.split('@')[0];
    const newUser = {
      username,
      email,
      bio: "Cinephile. Reviewer. Storyteller.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
      favoriteGenres: ["Sci-Fi", "Drama", "Thriller"],
      isGuest: false,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    setCurrentUser(newUser);
    return { success: true };
  };

  const signup = (username, email, password) => {
    const newUser = {
      username,
      email,
      bio: "Just joined CineVerse! Excited to share my film journey.",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop",
      favoriteGenres: [],
      isGuest: false,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    setCurrentUser(newUser);
    return { success: true };
  };

  const loginAsGuest = () => {
    const guestUser = {
      username: "Guest_Critic",
      email: "guest@cineverse.com",
      bio: "Exploring CineVerse as a guest. Writing reviews offline.",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=150&auto=format&fit=crop",
      favoriteGenres: ["Action", "Adventure"],
      isGuest: true,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    setCurrentUser(guestUser);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updatedData) => {
    setCurrentUser((prevUser) => {
      if (!prevUser) return null;
      return { ...prevUser, ...updatedData };
    });
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, loginAsGuest, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
