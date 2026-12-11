import React, { useState, useEffect } from 'react';
import { useApp } from '../context/content';
import './play.css';

export function Play() {
  const { activeBoard, completeSquare, currentUser } = useApp();
  const [selectedSquareId, setSelectedSquareId] = useState(0);

  // Reset focus to the first incomplete square whenever the active board changes
  useEffect(() => {
    if (!activeBoard) return;
    const firstIncomplete = activeBoard.squares.find((sq) => !sq.completed);
    setSelectedSquareId(firstIncomplete ? firstIncomplete.id : 0);
  }, [activeBoard?.id]);

  if (!activeBoard) {
    return (
      <main className="page-main">
        <h1 className="page-title">No Board Selected</h1>
        <p className="page-subtitle">Select or create a board to start playing.</p>
      </main>
    );
  }

  const focusedSquare =
    activeBoard.squares.find((sq) => sq.id === selectedSquareId) ||
    activeBoard.squares[0];

  const completedCount = activeBoard.squares.filter((sq) => sq.completed).length;

  const handleComplete = () => {
    if (!focusedSquare || focusedSquare.completed) return;
    completeSquare(activeBoard.id, focusedSquare.id);

    // Advance focus to the next incomplete square
    const nextSquare = activeBoard.squares.find(
      (sq) => sq.id !== focusedSquare.id && !sq.completed
    );
    if (nextSquare) {
      setSelectedSquareId(nextSquare.id);
    }
  };

  return (
    <main className="page-main">
      <div className="play-header">
        <div>
          <h1 className="page-title">{activeBoard.title}</h1>
          <p className="page-subtitle">
            Playing as <strong>{currentUser?.username || 'Guest'}</strong> &bull;{' '}
            {completedCount} / {activeBoard.squares.length} Completed
          </p>
        </div>
      </div>

      <div className="play-layout">
        {/* Side Board */}
        <aside className="board-sidebar">
          <h3 className="board-heading">Board Overview</h3>
          <div
            id="game-board"
            className="game-board"
            style={{
              gridTemplateColumns: `repeat(${activeBoard.size}, minmax(0, 1fr))`,
            }}
          >
            {activeBoard.squares.map((square) => {
              const isSelected = square.id === focusedSquare.id;
              return (
                <button
                  key={square.id}
                  type="button"
                  onClick={() => setSelectedSquareId(square.id)}
                  className={`board-tile ${isSelected ? 'is-selected' : ''} ${
                    square.completed ? 'is-completed' : ''
                  }`}
                >
                  <span className="tile-title">{square.title}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Focused Square Detail Panel */}
        <section className="square-focus-panel">
          <div className="focus-card">
            <div className="focus-meta">
              <span className="square-badge">
                Square #{focusedSquare.id + 1}
              </span>
              {focusedSquare.completed && (
                <span className="status-badge">Completed</span>
              )}
            </div>

            <h2 className="focus-title">{focusedSquare.title}</h2>

            <div className="focus-instructions">
              <h4>Instructions</h4>
              <p>
                {focusedSquare.instructions ||
                  'No additional instructions provided for this square.'}
              </p>
            </div>

            <div className="focus-actions">
              <button
                type="button"
                className="btn-calm btn-complete"
                onClick={handleComplete}
                disabled={focusedSquare.completed}
              >
                {focusedSquare.completed ? 'Completed' : 'Complete'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}