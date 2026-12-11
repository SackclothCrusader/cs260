import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './boards.css';

export function Boards() {
  const { boards, activeBoard, selectBoard, updateBoard, createEmptyBoard, currentUser } =
    useApp();
  const navigate = useNavigate();

  const [editingBoardId, setEditingBoardId] = useState(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCooldown, setDraftCooldown] = useState(60);
  const [draftSquares, setDraftSquares] = useState([]);

  const handlePlay = (boardId) => {
    selectBoard(boardId);
    navigate('/');
  };

  const handleOpenEdit = (board) => {
    setEditingBoardId(board.id);
    setDraftTitle(board.title);
    setDraftCooldown(board.completionTimeSeconds ?? 60);
    setDraftSquares(
      board.squares.map((sq) => ({
        id: sq.id,
        title: sq.title,
        instructions: sq.instructions || '',
        completed: sq.completed,
      }))
    );
  };

  const handleCreateEmptyBoard = () => {
    const emptyBoard = createEmptyBoard({
      title: `New Board ${boards.length + 1}`,
      size: 5,
      completionTimeSeconds: 60,
    });
    handleOpenEdit(emptyBoard);
  };

  const handleCancelEdit = () => {
    setEditingBoardId(null);
    setDraftSquares([]);
  };

  const handleSquareChange = (index, field, value) => {
    setDraftSquares((prev) =>
      prev.map((sq, i) => (i === index ? { ...sq, [field]: value } : sq))
    );
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingBoardId) return;

    const trimmedTitle = draftTitle.trim();
    if (!trimmedTitle) return;

    updateBoard(editingBoardId, {
      title: trimmedTitle,
      completionTimeSeconds: draftCooldown,
      squares: draftSquares.map((sq, index) => ({
        ...sq,
        title: sq.title.trim() || `Square ${index + 1}`,
        instructions: sq.instructions ?? '',
      })),
    });

    setEditingBoardId(null);
    setDraftSquares([]);
  };

  return (
    <section className="boards-page">
      <div className="boards-header">
        <div>
          <h1 className="page-title">Boards of Becoming</h1>
          <p className="page-subtitle">
            Choose a board to play or edit its settings and squares.
          </p>
        </div>

        <button
          type="button"
          className="btn-calm btn-new-board"
          onClick={handleCreateEmptyBoard}
        >
          + New Empty Board
        </button>
      </div>

      <div className="boards-grid">
        {boards.map((board) => {
          const isActive = activeBoard?.id === board.id;
          const isOwner = currentUser && board.author === currentUser.username;
          const completedCount = board.squares.filter((sq) => sq.completed).length;
          const cooldown = board.completionTimeSeconds ?? 60;

          return (
            <article
              key={board.id}
              className={`board-card ${isActive ? 'is-active-board' : ''}`}
            >
              <div className="board-card-top">
                <h2 className="board-card-title">{board.title}</h2>
                {isActive && <span className="active-badge">Active</span>}
              </div>

              <div className="board-card-meta">
                <span>
                  Grid: {board.size}x{board.size} ({board.squares.length} squares)
                </span>
                <span>Cooldown: {cooldown}s</span>
                <span>
                  Progress: {completedCount}/{board.squares.length}
                </span>
                {board.author && <span>By {board.author}</span>}
              </div>

              <div className="board-card-actions">
                <button
                  type="button"
                  className="btn-calm btn-play-board"
                  onClick={() => handlePlay(board.id)}
                >
                  Play
                </button>

                {isOwner && (
                  <button
                    type="button"
                    className="btn-calm btn-edit-board"
                    onClick={() => handleOpenEdit(board)}
                  >
                    Edit
                  </button>
                )}
              </div>

            </article>
          );
        })}
      </div>

      {editingBoardId && (
        <div
          className="edit-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Board"
        >
          <form className="edit-modal-card" onSubmit={handleSaveEdit}>
            <div className="edit-modal-header">
              <h2>Edit Board</h2>
              <button
                type="button"
                className="btn-close-modal"
                onClick={handleCancelEdit}
                aria-label="Close editor"
              >
                &times;
              </button>
            </div>

            <div className="edit-settings-grid">
              <label className="edit-field">
                <span>Board Title</span>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  required
                />
              </label>

              <label className="edit-field">
                <span>Completion Delay (seconds)</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={draftCooldown}
                  onChange={(e) => setDraftCooldown(e.target.value)}
                  required
                />
              </label>
            </div>

            <div className="edit-squares-section">
              <h3>Squares ({draftSquares.length})</h3>
              <div className="edit-squares-list">
                {draftSquares.map((sq, index) => (
                  <div key={sq.id ?? index} className="edit-square-row">
                    <div className="edit-square-index">#{index + 1}</div>
                    <div className="edit-square-inputs">
                      <label className="edit-field">
                        <span>Title</span>
                        <input
                          type="text"
                          placeholder={`Square ${index + 1} title`}
                          value={sq.title}
                          onChange={(e) =>
                            handleSquareChange(index, 'title', e.target.value)
                          }
                        />
                      </label>
                      <label className="edit-field">
                        <span>Instructions</span>
                        <textarea
                          rows="2"
                          placeholder="What should the player do?"
                          value={sq.instructions}
                          onChange={(e) =>
                            handleSquareChange(
                              index,
                              'instructions',
                              e.target.value
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="edit-modal-footer">
              <button
                type="button"
                className="btn-calm btn-cancel-edit"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
              <button type="submit" className="btn-calm btn-save-edit">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}