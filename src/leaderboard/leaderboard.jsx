import React, { useState, useEffect } from 'react';
import './leaderboard.css';

export function Leaderboard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const updateLeaderboard = () => {
      try {
        const storedScores = localStorage.getItem('beboard_scores');

        if (!storedScores) {
          setScores([]);
          return;
        }

        const parsedScores = JSON.parse(storedScores);

        if (!Array.isArray(parsedScores)) {
          setScores([]);
          return;
        }

        const sortedScores = parsedScores
          .filter(
            (player) =>
              typeof player.username === 'string' &&
              typeof player.score === 'number' &&
              Number.isFinite(player.score)
          )
          .sort((a, b) => b.score - a.score);

        setScores(sortedScores);
      } catch (error) {
        console.error('Failed to load leaderboard scores:', error);
        setScores([]);
      }
    };

    updateLeaderboard();

    const interval = setInterval(updateLeaderboard, 1000);

    return () => clearInterval(interval);
  }, []);

  const getRank = (index) => {
    const medals = ['🥇', '🥈', '🥉'];

    return medals[index]
      ? `${medals[index]} ${index + 1}`
      : index + 1;
  };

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
              {scores.length > 0 ? (
                scores.map((player, index) => (
                  <tr key={player.username}>
                    <td>{getRank(index)}</td>
                    <td>{player.username}</td>
                    <td>{player.score.toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">No scores available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}