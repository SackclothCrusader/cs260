import React, { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import './play.css';

function calculateScoreAndBingos(squares, size) {
  if (!Array.isArray(squares) || !size || size < 1) {
    return { score: 0, completedCount: 0, bingoCount: 0 };
  }

  let completedCount = 0;
  for (const sq of squares) {
    if (sq.completed) completedCount += 1;
  }

  let bingoCount = 0;

  for (let r = 0; r < size; r += 1) {
    let rowComplete = true;
    for (let c = 0; c < size; c += 1) {
      if (!squares[r * size + c]?.completed) {
        rowComplete = false;
        break;
      }
    }
    if (rowComplete) bingoCount += 1;
  }

  for (let c = 0; c < size; c += 1) {
    let colComplete = true;
    for (let r = 0; r < size; r += 1) {
      if (!squares[r * size + c]?.completed) {
        colComplete = false;
        break;
      }
    }
    if (colComplete) bingoCount += 1;
  }

  let mainDiagComplete = true;
  for (let i = 0; i < size; i += 1) {
    if (!squares[i * size + i]?.completed) {
      mainDiagComplete = false;
      break;
    }
  }
  if (mainDiagComplete) bingoCount += 1;

  let antiDiagComplete = true;
  for (let i = 0; i < size; i += 1) {
    if (!squares[i * size + (size - 1 - i)]?.completed) {
      antiDiagComplete = false;
      break;
    }
  }
  if (antiDiagComplete) bingoCount += 1;

  return {
    score: completedCount * 10 + bingoCount * 50,
    completedCount,
    bingoCount,
  };
}

function formatRemainingTime(msRemaining) {
  const totalSeconds = Math.max(1, Math.ceil(msRemaining / 1000));
  if (totalSeconds < 60) {
    return `${totalSeconds}s`;
  }
  const totalMinutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (totalMinutes < 60) {
    return seconds > 0 ? `${totalMinutes}m ${seconds}s` : `${totalMinutes}m`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

export function Play() {
  const { activeBoard, completeSquare, resetBoard, currentUser } = useApp();
  const [selectedSquareId, setSelectedSquareId] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [floatingGain, setFloatingGain] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!floatingGain) return;
    const timeout = setTimeout(() => setFloatingGain(null), 1200);
    return () => clearTimeout(timeout);
  }, [floatingGain]);

  const pickRandomUncompletedSquare = useCallback((board, excludeId = null) => {
    const candidates = board.squares.filter(
      (sq) => !sq.completed && sq.id !== excludeId
    );
    if (candidates.length > 0) {
      return candidates[Math.floor(Math.random() * candidates.length)].id;
    }

    const anyUncompleted = board.squares.filter((sq) => !sq.completed);
    if (anyUncompleted.length > 0) {
      return anyUncompleted[Math.floor(Math.random() * anyUncompleted.length)].id;
    }

    return board.squares[0]?.id ?? 0;
  }, []);

  useEffect(() => {
    if (!activeBoard) return;
    setSelectedSquareId(pickRandomUncompletedSquare(activeBoard));
  }, [activeBoard?.id, pickRandomUncompletedSquare]);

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

  const { score: boardScore, completedCount } = calculateScoreAndBingos(
    activeBoard.squares,
    activeBoard.size
  );

  const allSquaresCompleted =
    activeBoard.squares.length > 0 &&
    completedCount === activeBoard.squares.length;

  const cooldownSeconds = activeBoard.completionTimeSeconds ?? 60;
  const cooldownMs = cooldownSeconds * 1000;

  const boardCoolingDown =
    cooldownMs > 0 &&
    activeBoard.lastCompletedAt != null &&
    now - activeBoard.lastCompletedAt < cooldownMs;

  const msUntilNextCompletion =
    activeBoard.lastCompletedAt != null
      ? Math.max(0, cooldownMs - (now - activeBoard.lastCompletedAt))
      : 0;

  const isCompleteDisabled = focusedSquare.completed || boardCoolingDown;

  const getCompleteLabel = () => {
    if (focusedSquare.completed) return 'Completed';
    if (boardCoolingDown) {
      return `Wait ${formatRemainingTime(msUntilNextCompletion)}`;
    }
    return 'Complete';
  };

  const handleComplete = () => {
    if (isCompleteDisabled || allSquaresCompleted) return;

    const prevStats = calculateScoreAndBingos(activeBoard.squares, activeBoard.size);
    const updatedSquares = activeBoard.squares.map((sq) =>
      sq.id === focusedSquare.id ? { ...sq, completed: true } : sq
    );
    const nextStats = calculateScoreAndBingos(updatedSquares, activeBoard.size);
    const pointsAdded = nextStats.score - prevStats.score;

    const completionTime = Date.now();
    setNow(completionTime);
    completeSquare(activeBoard.id, focusedSquare.id, pointsAdded);

    if (pointsAdded > 0) {
      setFloatingGain({ id: completionTime, points: pointsAdded });
    }

    const nextSquareId = pickRandomUncompletedSquare(
      { ...activeBoard, squares: updatedSquares },
      focusedSquare.id
    );
    setSelectedSquareId(nextSquareId);
  };

  const handleResetBoard = () => {
    resetBoard(activeBoard.id);
    setFloatingGain(null);
    setSelectedSquareId(0);
  };

  return (
    <main className="page-main">
      <div className="play-header">
        <div>
          <h1 className="page-title">{activeBoard.title}</h1>
          <p className="page-subtitle">
            {completedCount} / {activeBoard.squares.length} Completed &bull;{' '}
            <span className="completion-time-label">
              Board Cooldown: {cooldownSeconds}s
            </span>
          </p>
        </div>
      </div>

      <div className="play-layout">
        {/* Side Board or Congratulatory Banner */}
        <aside className="board-sidebar">
          <div className="board-score-header">
            {floatingGain && (
              <span key={floatingGain.id} className="floating-score-gain">
                +{floatingGain.points}
              </span>
            )}
            <h3 className="board-heading">Score: {boardScore}</h3>
          </div>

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
            {allSquaresCompleted ? (
              <>
                <div className="board-congrats">
                  <h4>Congratulations!</h4>
                  <p>
                    You completed every square on{' '}
                    <strong>{activeBoard.title}</strong> and earned{' '}
                    <strong>{boardScore}</strong> points on this board.
                  </p>
                  <p className="congrats-note">
                    Your account points stay saved when you reset the board.
                  </p>
                </div>

                <div className="focus-actions">
                  <button
                    type="button"
                    className="btn-calm btn-reset"
                    onClick={handleResetBoard}
                  >
                    Reset Board
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="focus-meta">
                  <span className="square-badge">
                    Square #{focusedSquare.id + 1}
                  </span>

                  {boardCoolingDown && (
                    <span className="status-badge">
                      Next square in {formatRemainingTime(msUntilNextCompletion)}
                    </span>
                  )}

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
                    disabled={isCompleteDisabled}
                  >
                    {getCompleteLabel()}
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}