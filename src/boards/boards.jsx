import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './boards.css';

const GUEST_BOARDS_KEY = 'beboard_guest_boards';

function isSampleBoard(board) {
  return Boolean(
    board?.isSample ||
      String(board?.author || '').trim().toLowerCase() === 'beboard'
  );
}

function readGuestBoardsFromStorage() {
  try {
    const raw = localStorage.getItem(GUEST_BOARDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((b) => b && !isSampleBoard(b)) : [];
  } catch (error) {
    console.error('Failed to read guest boards from localStorage:', error);
    return [];
  }
}

function writeGuestBoardsToStorage(guestBoards) {
  try {
    const sanitized = guestBoards.filter((b) => b && !isSampleBoard(b));
    localStorage.setItem(GUEST_BOARDS_KEY, JSON.stringify(sanitized));
  } catch (error) {
    console.error('Failed to save guest boards to localStorage:', error);
  }
}

export function Boards() {
  const { boards, activeBoard, selectBoard, updateBoard, createEmptyBoard, currentUser } =
    useApp();
  const navigate = useNavigate();

  const isSignedInUser =
    Boolean(currentUser?.username) &&
    currentUser.username.trim().toLowerCase() !== 'guest';

  const [serverBoards, setServerBoards] = useState([]);
  const [guestBoards, setGuestBoards] = useState(() => readGuestBoardsFromStorage());
  const [editingBoardId, setEditingBoardId] = useState(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCooldown, setDraftCooldown] = useState(60);
  const [draftSquares, setDraftSquares] = useState([]);

  // Persist guest boards to localStorage whenever guestBoards changes
  useEffect(() => {
    writeGuestBoardsToStorage(guestBoards);
  }, [guestBoards]);

  // Fetch BeBoard sample boards + signed-in user's own boards from backend
  useEffect(() => {
    let active = true;

    async function fetchBoardsFromService() {
      if (!isSignedInUser) {
        setServerBoards([]);
        return;
      }

      try {
        const res = await fetch('/api/boards', {
          method: 'GET',
          credentials: 'include',
        });

        if (!res.ok) {
          if (res.status === 401 && active) {
            setServerBoards([]);
          }
          return;
        }

        const data = await res.json();

        if (active && Array.isArray(data.boards)) {
          setServerBoards(data.boards);
        }
      } catch (error) {
        console.error('Failed to fetch boards:', error);
      }
    }

    fetchBoardsFromService();

    return () => {
      active = false;
    };
  }, [isSignedInUser]);


  const visibleBoards = useMemo(() => {
    const contextBoards = Array.isArray(boards) ? boards : [];
    const apiBoards = Array.isArray(serverBoards) ? serverBoards : [];

    // Include any non-sample boards from AppContext when in guest/unsigned mode
    // so guest-created boards always appear and persist in localStorage.
    const guestMerged = new Map();
    for (const gb of guestBoards) {
      if (gb?.id && !isSampleBoard(gb)) {
        guestMerged.set(gb.id, { ...gb, author: 'guest', storage: 'localStorage' });
      }
    }
    if (!isSignedInUser) {
      for (const cb of contextBoards) {
        if (
          cb?.id &&
          !isSampleBoard(cb) &&
          (!cb.author || cb.author.trim().toLowerCase() === 'guest')
        ) {
          guestMerged.set(cb.id, { ...cb, author: 'guest', storage: 'localStorage' });
        }
      }
    }

    const combined = [
      ...contextBoards,
      ...apiBoards,
      ...Array.from(guestMerged.values()),
    ];

    const dedupedById = new Map();
    for (const board of combined) {
      if (!board || !board.id) continue;
      dedupedById.set(board.id, board);
    }

    return Array.from(dedupedById.values()).filter((board) => {
      if (isSampleBoard(board)) return true;
      if (isSignedInUser) {
        return board.author === currentUser.username;
      }
      return guestMerged.has(board.id);
    });
  }, [boards, serverBoards, guestBoards, isSignedInUser, currentUser]);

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

  const handleCreateEmptyBoard = async () => {
    const emptyBoard = createEmptyBoard({
      title: `New Board ${visibleBoards.length + 1}`,
      size: 5,
      completionTimeSeconds: 60,
    });

    if (isSignedInUser) {
      const signedInBoard = {
        ...emptyBoard,
        id: emptyBoard?.id || `board-${Date.now()}`,
        author: currentUser.username,
        isSample: false,
        storage: 'database',
      };

      // TODO (Database): Store boards created by signed-in users on the server database
      // via POST /api/boards (backed by database queries instead of localStorage).
      try {
        const res = await fetch('/api/boards', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(signedInBoard),
        });
        if (res.ok) {
          const data = await res.json();
          const saved = data.board || signedInBoard;
          setServerBoards((prev) => [...prev, saved]);
          handleOpenEdit(saved);
          return;
        }
      } catch (error) {
        console.error('Failed to save signed-in board to server:', error);
      }

      setServerBoards((prev) => [...prev, signedInBoard]);
      handleOpenEdit(signedInBoard);
      return;
    }

    // Guest / unsigned boards stay in localStorage and are NOT sent to the server database.
    const localGuestBoard = {
      ...(emptyBoard || {}),
      id: emptyBoard?.id || `guest-${Date.now()}`,
      title: emptyBoard?.title || `New Board ${visibleBoards.length + 1}`,
      size: emptyBoard?.size || 5,
      completionTimeSeconds: emptyBoard?.completionTimeSeconds ?? 60,
      squares: Array.isArray(emptyBoard?.squares)
        ? emptyBoard.squares
        : Array.from({ length: 25 }, (_, i) => ({
            id: i + 1,
            title: `Square ${i + 1}`,
            instructions: '',
            completed: false,
          })),
      author: 'guest',
      isSample: false,
      storage: 'localStorage',
    };

    setGuestBoards((prev) => {
      const next = [...prev, localGuestBoard];
      writeGuestBoardsToStorage(next);
      return next;
    });
    handleOpenEdit(localGuestBoard);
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

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingBoardId) return;

    const trimmedTitle = draftTitle.trim();
    if (!trimmedTitle) return;

    const patchPayload = {
      title: trimmedTitle,
      completionTimeSeconds: draftCooldown,
      squares: draftSquares.map((sq, index) => ({
        ...sq,
        title: sq.title.trim() || `Square ${index + 1}`,
        instructions: sq.instructions ?? '',
      })),
    };

    updateBoard(editingBoardId, patchPayload);

    if (isSignedInUser) {
      // TODO (Database): Persist updated signed-in user board fields in the server database.
      try {
        const res = await fetch(`/api/boards/${editingBoardId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(patchPayload),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.board) {
            setServerBoards((prev) =>
              prev.map((b) => (b.id === editingBoardId ? data.board : b))
            );
          }
        }
      } catch (error) {
        console.error('Failed to update signed-in board on server:', error);
      }
    } else {
      // Guest boards stay in localStorage only
      setGuestBoards((prev) => {
        const next = prev.map((b) =>
          b.id === editingBoardId
            ? { ...b, ...patchPayload, author: 'guest', storage: 'localStorage' }
            : b
        );
        writeGuestBoardsToStorage(next);
        return next;
      });
    }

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
        {visibleBoards.map((board) => {
          const isActive = activeBoard?.id === board.id;
          const isSample = isSampleBoard(board);
          const isOwner =
            !isSample &&
            isSignedInUser &&
            board.author === currentUser.username;
          const canEdit = isOwner || (!isSignedInUser && !isSample);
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

                {canEdit && (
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