import React from 'react';
import tailwindcss from '@tailwindcss/vite'
import './app.css';

import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { Boards } from './boards/boards';
import { Play } from './play/play';
import { Create } from './create/create';
import { Login } from './login/login';
import { Leaderboard } from './leaderboard/leaderboard';


export default function App() {
  return (
    <BrowserRouter>
        <div className="body bg-dark text-light">
        <header className="container-fluid">
            <nav className="navbar fixed-top navbar-dark">
            <div className="navbar-brand">
                Simon<sup>&reg;</sup>
            </div>
            <menu className="navbar-nav">
                <li className="nav-item">
                <NavLink className="nav-link" href="play.html">
                    Play
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink className="nav-link" href="scores.html">
                    Create
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink className="nav-link" href="about.html">
                    Boards
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink className="nav-link" href="about.html">
                    Leaderboard
                </NavLink>
                </li>
                <li className="nav-item">
                <NavLink className="nav-link" href="index.html">
                    Login
                </NavLink>
                </li>
            </menu>
            </nav>
        </header>

        <main>App components go here</main>

        <footer className="bg-dark text-white-50">
            <div className="container-fluid">
            <span className="text-reset">Aiden Betzer</span>
            <a className="text-reset" href="https://github.com/SackclothCrusader/cs260" target="_blank" rel="noopener noreferrer">
                Source
            </a>
            </div>
        </footer>
        </div>
    </BrowserRouter>
  );
}