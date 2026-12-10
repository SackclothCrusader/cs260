import React from 'react';

export function Login() {
  return (
    <main class="page-main">
      <h1 class="page-title">Welcome to BeBoard</h1>

      <p class="page-subtitle">
        A gamified method for self improvement.
      </p>

      <div class="game-container login-card">
        <input
          type="text"
          id="username"
          placeholder="Username"
          class="login-input"
        />
        <input
          type="password"
          id="password"
          placeholder="Password"
          class="login-input"
        />
        <button id="login" type="button" class="btn-calm login-btn">Login</button>
      </div>
    </main>
  );
}