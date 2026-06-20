import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Film, User, Mail, Lock, LogIn } from 'lucide-react';
import styles from './Auth.module.css';

export default function Auth() {
  const { currentUser, login, signup, loginAsGuest } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      tempErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }

    if (!formData.password) {
      tempErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLoginTab) {
      if (!formData.username) {
        tempErrors.username = 'Username is required';
      }
      if (formData.password !== formData.confirmPassword) {
        tempErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (isLoginTab) {
      const res = login(formData.email, formData.password);
      if (res.success) {
        showToast('Successfully signed in!', 'success');
        navigate('/');
      }
    } else {
      const res = signup(formData.username, formData.email, formData.password);
      if (res.success) {
        showToast('Successfully registered!', 'success');
        navigate('/');
      }
    }
  };

  const handleGuestClick = () => {
    loginAsGuest();
    showToast('Signed in as Guest', 'info');
    navigate('/');
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.logoHeader}>
          <Film className={styles.logoIcon} size={36} />
          <h1 className={styles.logoText}>Cine<span>Verse</span></h1>
          <p className={styles.subtitle}>Your cinematic journey begins here</p>
        </div>

        {/* Tab Selection */}
        <div className={styles.tabGroup}>
          <button
            className={`${styles.tabButton} ${isLoginTab ? styles.activeTab : ''}`}
            onClick={() => { setIsLoginTab(true); setErrors({}); }}
          >
            Sign In
          </button>
          <button
            className={`${styles.tabButton} ${!isLoginTab ? styles.activeTab : ''}`}
            onClick={() => { setIsLoginTab(false); setErrors({}); }}
          >
            Sign Up
          </button>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          {!isLoginTab && (
            <div className={styles.inputWrapper}>
              <User size={18} className={styles.inputIcon} />
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className={styles.inputField}
              />
              {errors.username && <span className={styles.errorMessage}>{errors.username}</span>}
            </div>
          )}

          <div className={styles.inputWrapper}>
            <Mail size={18} className={styles.inputIcon} />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className={styles.inputField}
            />
            {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
          </div>

          <div className={styles.inputWrapper}>
            <Lock size={18} className={styles.inputIcon} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={styles.inputField}
            />
            {errors.password && <span className={styles.errorMessage}>{errors.password}</span>}
          </div>

          {!isLoginTab && (
            <div className={styles.inputWrapper}>
              <Lock size={18} className={styles.inputIcon} />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={styles.inputField}
              />
              {errors.confirmPassword && <span className={styles.errorMessage}>{errors.confirmPassword}</span>}
            </div>
          )}

          <button type="submit" className={styles.submitButton}>
            <LogIn size={18} />
            <span>{isLoginTab ? 'Sign In' : 'Sign Up'}</span>
          </button>
        </form>

        <div className={styles.divider}>
          <span>or</span>
        </div>

        <button 
          type="button" 
          onClick={handleGuestClick} 
          className={styles.guestButton}
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
