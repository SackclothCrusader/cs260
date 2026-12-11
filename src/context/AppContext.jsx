import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

const DEFAULT_BOARD = {
  id: 'default-personal-dev',
  title: '25 Personal Development Goals',
  size: 5,
  completionTimeSeconds: 60, // Required wait between completing squares on this board
  lastCompletedAt: null,   // Timestamp (ms) of the most recent square completion on this board
  author: 'BeBoard',
  squares: [
    { id: 0, title: 'Read 12 Books', instructions: 'Read one chapter a day or finish one book per month and log your key takeaway.', completed: false },
    { id: 1, title: 'Exercise 4 Times a Week', instructions: 'Complete at least 30 minutes of intentional movement—cardio, lifting, or yoga.', completed: false },
    { id: 2, title: 'Wake Up Earlier', instructions: 'Set your alarm 30 minutes earlier than usual and stay out of bed once it rings.', completed: false },
    { id: 3, title: 'Learn a New Skill', instructions: 'Dedicate 45 minutes to practicing a new technical, musical, or creative skill.', completed: false },
    { id: 4, title: 'Drink More Water', instructions: 'Drink at least 64 oz (2 liters) of water before the end of the day.', completed: false },
    { id: 5, title: 'Practice Daily Gratitude', instructions: 'Write down three specific things you are grateful for today.', completed: false },
    { id: 6, title: 'Save Money', instructions: 'Skip an impulse purchase today and transfer that amount into savings.', completed: false },
    { id: 7, title: 'Journal Every Day', instructions: 'Spend 10 uninterrupted minutes writing your thoughts, wins, and reflections.', completed: false },
    { id: 8, title: 'Eat Healthier', instructions: 'Prepare a balanced home-cooked meal featuring whole foods and vegetables.', completed: false },
    { id: 9, title: 'Reduce Screen Time', instructions: 'Put away all screens 1 hour before bed and keep social media under 30 minutes.', completed: false },
    { id: 10, title: 'Learn a New Language', instructions: 'Complete a 20-minute language lesson and practice speaking out loud.', completed: false },
    { id: 11, title: 'Build Confidence', instructions: 'Speak up in a meeting, introduce yourself to someone new, or tackle a tough task first.', completed: false },
    { id: 12, title: 'Practice Meditation', instructions: 'Sit quietly for 10 minutes focusing solely on your breath.', completed: false },
    { id: 13, title: 'Be More Organized', instructions: 'Declutter your workspace or digital desktop and organize tomorrow’s task list.', completed: false },
    { id: 14, title: 'Travel Somewhere New', instructions: 'Visit a park, trail, neighborhood, or town you have never explored before.', completed: false },
    { id: 15, title: 'Spend Time with Family', instructions: 'Have a distraction-free meal, call, or activity with family or close friends.', completed: false },
    { id: 16, title: 'Improve Public Speaking', instructions: 'Practice a 3-minute talk or record yourself explaining a concept clearly.', completed: false },
    { id: 17, title: 'Volunteer', instructions: 'Donate an hour of your time or help a neighbor or community organization.', completed: false },
    { id: 18, title: 'Develop a Hobby', instructions: 'Spend an hour on a non-work hobby purely for enjoyment.', completed: false },
    { id: 19, title: 'Get Better Sleep', instructions: 'Aim for 7.5–8 hours of sleep in a cool, dark room on a consistent schedule.', completed: false },
    { id: 20, title: 'Set Career Goals', instructions: 'Write down your 6-month and 2-year career milestones with one next action.', completed: false },
    { id: 21, title: 'Be More Patient', instructions: 'Pause and take three deep breaths the next time you feel rushed or frustrated.', completed: false },
    { id: 22, title: 'Overcome a Fear', instructions: 'Take one concrete step toward something you have been avoiding out of fear.', completed: false },
    { id: 23, title: 'Practice Self-Care', instructions: 'Take a long walk, stretch, or do something restorative without guilt.', completed: false },
    { id: 24, title: 'Learn to Cook', instructions: 'Follow a new recipe from scratch without ordering takeout.', completed: false },
  ],
};

export function AppProvider({ children }) {
  // 1. Current Logged-in User (Login Page)
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('beboard_user');
    return saved ? JSON.parse(saved) : null;
  });

  // 2. All Created Boards (Create Page & Boards Page)
  const [boards, setBoards] = useState(() => {
    const saved = localStorage.getItem('beboard_boards');
    return saved ? JSON.parse(saved) : [DEFAULT_BOARD];
  });

  // 3. Currently Selected Board ID (Boards Page -> Play Page)
  const [activeBoardId, setActiveBoardId] = useState(() => {
    return localStorage.getItem('beboard_active_id') || DEFAULT_BOARD.id;
  });

  // 4. Leaderboard Scores (Play Page -> Leaderboard Page)
  const [scores, setScores] = useState(() => {
    const saved = localStorage.getItem('beboard_scores');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('beboard_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('beboard_boards', JSON.stringify(boards));
  }, [boards]);

  useEffect(() => {
    localStorage.setItem('beboard_active_id', activeBoardId);
  }, [activeBoardId]);

  useEffect(() => {
    localStorage.setItem('beboard_scores', JSON.stringify(scores));
  }, [scores]);

  // --- Actions used by each page ---

  // Login Page
  const login = (username) => setCurrentUser({ username });
  const logout = () => setCurrentUser(null);

  // Boards Page: pick a board to play
  const selectBoard = (boardId) => setActiveBoardId(boardId);

  // Play Page: mark a square complete and update the user's score
  const completeSquare = (boardId, squareId) => {
    let wasNewlyCompleted = false;

    setBoards((prevBoards) =>
        prevBoards.map((board) => {
        if (board.id !== boardId) return board;

        const cooldownMs = (board.completionTimeSeconds ?? 60) * 1000;
        const now = Date.now();
        const boardCoolingDown =
            cooldownMs > 0 &&
            board.lastCompletedAt != null &&
            now - board.lastCompletedAt < cooldownMs;

        if (boardCoolingDown) {
            return board;
        }

        const targetSquare = board.squares.find((sq) => sq.id === squareId);
        if (!targetSquare || targetSquare.completed) {
            return board;
        }

        wasNewlyCompleted = true;
        return {
            ...board,
            lastCompletedAt: now,
            squares: board.squares.map((sq) =>
            sq.id === squareId ? { ...sq, completed: true } : sq
            ),
        };
        })
    );

    if (wasNewlyCompleted) {
        const playerName = currentUser?.username || 'Guest';
        setScores((prevScores) => {
        const existing = prevScores.find((s) => s.username === playerName);
        if (existing) {
            return prevScores.map((s) =>
            s.username === playerName ? { ...s, score: s.score + 100 } : s
            );
        }
        return [...prevScores, { username: playerName, score: 100 }];
        });
    }
    };

  const activeBoard = boards.find((b) => b.id === activeBoardId) || boards[0];

  // Leaderboard Page: sorted highest score first
  const leaderboard = [...scores].sort((a, b) => b.score - a.score);


  // Reset board to be played again
  const resetBoard = (boardId) => {
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id !== boardId) return board;
        return {
          ...board,
          lastCompletedAt: null,
          squares: board.squares.map((sq) => ({
            ...sq,
            completed: false,
          })),
        };
      })
    );
  };

  // Update board: update title, cooldown, and squares
  const updateBoard = (boardId, { title, completionTimeSeconds, squares }) => {
    const parsedSeconds = Number(completionTimeSeconds);
    setBoards((prevBoards) =>
      prevBoards.map((board) => {
        if (board.id !== boardId) return board;

        const updatedSquares = squares.map((sq, index) => {
          const existing = board.squares.find((item) => item.id === sq.id);
          return {
            id: existing ? existing.id : index,
            title: sq.title,
            instructions: sq.instructions,
            completed: existing ? existing.completed : false,
          };
        });
        
        return {
          ...board,
          title: title.trim() || board.title,
          completionTimeSeconds:
            Number.isFinite(parsedSeconds) && parsedSeconds >= 0
              ? parsedSeconds
              : board.completionTimeSeconds ?? 60,
          squares: updatedSquares,
        };
      })
    );
  };


  // Empty Board Creator: creates a new board with default values and empty squares
  const createEmptyBoard = ({
    title = 'Untitled Board',
    size = 5,
    completionTimeSeconds = 60,
  } = {}) => {
    const clampedSize = Math.max(2, Math.min(30, Number(size) || 5));
    const totalSquares = clampedSize * clampedSize;
    const parsedSeconds = Number(completionTimeSeconds);

    const newBoard = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      title: title.trim() || 'Untitled Board',
      size: clampedSize,
      completionTimeSeconds:
        Number.isFinite(parsedSeconds) && parsedSeconds >= 0 ? parsedSeconds : 60,
      lastCompletedAt: null,
      author: currentUser?.username || 'Guest',
      squares: Array.from({ length: totalSquares }, (_, index) => ({
        id: index,
        title: '',
        instructions: '',
        completed: false,
      })),
    };

    setBoards((prev) => [...prev, newBoard]);
    setActiveBoardId(newBoard.id);
    return newBoard;
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        boards,
        activeBoard,
        selectBoard,
        completeSquare,
        leaderboard,
        updateBoard,
        resetBoard,
        createEmptyBoard,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);