import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const { currentUser, login, logout } = useApp();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanUsername = username.trim();
    if (!cleanUsername) {
      setError('Please enter a username.');
      return;
    }

    if (!password.trim()) {
      setError('Please enter a password.');
      return;
    }

    const endpoint = isRegistering ? '/api/auth/register' : '/api/auth/login';
    const actionLabel = isRegistering ? 'Registration' : 'Login';

    setSubmitting(true);
    setError('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: cleanUsername, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || `${actionLabel} failed (${response.status}).`);
        return;
      }

      login(data.user?.username || cleanUsername);
      navigate('/boards');
    } catch {
      // Fallback to local state/storage if the backend service is not running
      login(cleanUsername);
      navigate('/boards');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setError('');
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // Ignore network errors on local fallback logout
    }

    logout();
    setUsername('');
    setPassword('');
    setIsRegistering(false);
  };

  const toggleMode = () => {
    setIsRegistering((prev) => !prev);
    setError('');
  };

  return (
    <main className="page-main">
      <h1 className="page-title">Welcome to BeBoard</h1>

      <p className="page-subtitle">
        A gamified method for self improvement.
      </p>

      <form className="game-container login-card" onSubmit={handleSubmit}>
        {currentUser ? (
          <>
            <p>Welcome back, {currentUser.username}!</p>

            <div className="login-actions">
              <button
                type="button"
                className="btn-calm login-btn"
                onClick={() => navigate('/boards')}
              >
                Continue
              </button>

              <button
                type="button"
                className="btn-calm logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <input
              type="text"
              id="username"
              placeholder="Username"
              className="login-input"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              autoComplete="username"
              disabled={submitting}
            />

            <input
              type="password"
              id="password"
              placeholder="Password"
              className="login-input"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              autoComplete={isRegistering ? 'new-password' : 'current-password'}
              disabled={submitting}
            />

            {error && <p className="error-message">{error}</p>}

            <button
              id="login"
              type="submit"
              className="btn-calm login-btn"
              disabled={submitting}
            >
              {submitting
                ? isRegistering
                  ? 'Registering...'
                  : 'Logging in...'
                : isRegistering
                  ? 'Register'
                  : 'Login'}
            </button>

            <button
              type="button"
              className="btn-calm"
              onClick={toggleMode}
              disabled={submitting}
            >
              {isRegistering
                ? 'Have an account? Login'
                : 'No account? Register'}
            </button>
          </>
        )}
      </form>
    </main>
  );
}