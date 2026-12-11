import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './app.css';

import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/content';
import { Boards } from './boards/boards';
import { Play } from './play/play';
import { Create } from './create/create';
import { Login } from './login/login';
import { Leaderboard } from './leaderboard/leaderboard';

function AppShell() {
  const { currentUser } = useApp();

  return (
    <div className="body bg-dark text-light min-vh-100 d-flex flex-column">
      <header className="site-header">
        <div className="header-inner d-flex justify-content-between align-items-center">
          <nav className="navbar navbar-expand navbar-dark p-0" aria-label="Primary">
            <div className="navbar-brand me-4">
              BeBoard<sup>&reg;</sup>
            </div>
              <menu className="navbar-nav flex-row flex-wrap gap-2 m-0 p-0">
                <li className="nav-item">
                  <NavLink className="nav-link px-2" to="/">
                    Play
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-2" to="/create">
                    Create
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-2" to="/boards">
                    Boards
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-2" to="/leaderboard">
                    Leaderboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-2" to="/login">
                    {currentUser ? currentUser.username : 'Login'}
                  </NavLink>
                </li>
              </menu>
            </nav>

            <div className="header-user text-end">
              Playing as <strong>{currentUser?.username || 'Guest'}</strong>
            </div>
        </div>
      </header>

      <main className="page-main flex-grow-1 w-100">
        <Routes>
          <Route path="/" element={<Play />} />
          <Route path="/boards" element={<Boards />} />
          <Route path="/create" element={<Create />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer w-100">
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-reset">Aiden Betzer</span>
          <a
            className="footer-link"
            href="https://github.com/SackclothCrusader/cs260"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source
          </a>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  );
}

function NotFound() {
  return (
    <div className="container-fluid bg-secondary text-center p-4 rounded">
      404: Return to sender. Address unknown.
    </div>
  );
}