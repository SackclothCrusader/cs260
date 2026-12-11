import React, { useState } from 'react'; import { useApp } from '../context/AppContext'; import { useNavigate } from 'react-router-dom';

export function Login() { const { currentUser, login, logout } = useApp(); const navigate = useNavigate();

const [username, setUsername] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');

const handleLogin = (e) => { e.preventDefault();

if (!username.trim()) {
  setError('Please enter a username.');
  return;
}

if (!password.trim()) {
  setError('Please enter a password.');
  return;
}

login(username.trim());
navigate('/boards');

};

const handleLogout = () => { logout(); setUsername(''); setPassword(''); setError(''); };

return ( <main className="page-main"> <h1 className="page-title">Welcome to BeBoard</h1>

  <p className="page-subtitle">
    A gamified method for self improvement.
  </p>

  <form className="game-container login-card" onSubmit={handleLogin}>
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
          autoComplete="current-password"
        />

        {error && <p className="error-message">{error}</p>}

        <button
          id="login"
          type="submit"
          className="btn-calm login-btn"
        >
          Login
        </button>
      </>
    )}
  </form>
</main>

); }