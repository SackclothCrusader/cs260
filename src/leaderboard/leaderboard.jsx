import React from 'react';
import './leaderboard.css';

export function Leaderboard() {
  return (
    <main className="page-main">
      <h1 className="page-title">Welcome to BeBoard</h1>

      <p className="page-subtitle">
        A gamified method for self improvement.
      </p>

      <p className="quote-banner">
        Quote API placeholder
      </p>

      {/* Websocket Placeholder */}

      <section className="leaderboard">
        <h2 className="leaderboard-title">🏆 Leaderboard</h2>

        <div className="leaderboard-table-wrap">
          <table className="leaderboard-table">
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