import React from 'react';

export function Login() {
  return (
    <main class="page-main">
      <h1 class="page-title">Welcome to BeBoard</h1>

      <p class="page-subtitle">
        A gamified method for self improvement.
      </p>

      <div className="game-container login-card">
        <input
          type="text"
          id="username"
          placeholder="Username"
          className="login-input"
        />
        <input
          type="password"
          id="password"
          placeholder="Password"
          className="login-input"
        />
        <button id="login" type="button" className="btn-calm login-btn">Login</button>
      </div>
    </main>
  );
}