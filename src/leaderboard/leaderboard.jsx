import React from 'react';
import './leaderboard.css';

export function Leaderboard() {
  return (
    <main class="page-main">
      <h1 class="page-title">Welcome to BeBoard</h1>

      <p class="page-subtitle">
        A gamified method for self improvement.
      </p>

      <p class="quote-banner">
        Quote API placeholder
      </p>

      {/* Websocket Placeholder */}

      <section class="leaderboard">
        <h2 class="leaderboard-title">🏆 Leaderboard</h2>

        <div class="leaderboard-table-wrap">
          <table class="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Points</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>🥇 1</td>
                <td>PlayerOne</td>
                <td>1,250</td>
              </tr>
              <tr>
                <td>🥈 2</td>
                <td>PlayerTwo</td>
                <td>1,100</td>
              </tr>
              <tr>
                <td>🥉 3</td>
                <td>PlayerThree</td>
                <td>950</td>
              </tr>
              <tr>
                <td>4</td>
                <td>PlayerFour</td>
                <td>825</td>
              </tr>
              <tr>
                <td>5</td>
                <td>PlayerFive</td>
                <td>700</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}