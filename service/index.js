require('dotenv').config();

const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const { v4: uuid } = require('uuid');
const AUTH_COOKIE_NAME = 'auth_token';

// Use port 4000 for local development
const port = process.argv.length > 2 ? process.argv[2] : 4000;

// Serve static files from the public directory
app.use(express.static('public'));


app.use(express.json());
app.use(cookieParser());

// Replace with your database or persistent store as you expand endpoints
const users = new Map(); // username -> { id, username, passwordHash }
const sessions = new Map(); // token -> { username, createdAt }
const boards = new Map(); // boardId -> { id, name, owner, createdAt }

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 1000 * 60 * 60 * 24 * 7,
  };
}

function attachCurrentUser(req, res, next) {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (token && sessions.has(token)) {
    req.sessionUser = sessions.get(token);
  }
  next();
}

app.use(attachCurrentUser);


function getUserBoards(username) {
  if (!boards.has(username)) {
    boards.set(username, new Map());
  }

  return boards.get(username);
}

function requireAuth(req, res, next) {
  if (!req.sessionUser) {
    return res.status(401).json({
      error: 'Authentication required.',
    });
  }

  next();
}


app.get('/api/boards', requireAuth, (req, res) => {
  const userBoards = getUserBoards(req.sessionUser.username);

  return res.json({
    boards: Array.from(userBoards.values()),
  });
});

app.post('/api/boards', requireAuth, (req, res) => {
  const body = req.body || {};

  const title = String(body.title || '').trim();

  if (!title) {
    return res.status(400).json({
      error: 'Board title is required.',
    });
  }

  if (!Array.isArray(body.squares) || body.squares.length === 0) {
    return res.status(400).json({
      error: 'A board must contain at least one square.',
    });
  }

  if (body.squares.length > 900) {
    return res.status(400).json({
      error: 'A board cannot contain more than 900 squares.',
    });
  }

  const size = Number(body.size);

  if (
    !Number.isInteger(size) ||
    size < 2 ||
    size > 30 ||
    body.squares.length !== size * size
  ) {
    return res.status(400).json({
      error: 'Invalid board dimensions.',
    });
  }

  const completionTimeSeconds = Number(
    body.completionTimeSeconds ?? 60
  );

  if (
    !Number.isInteger(completionTimeSeconds) ||
    completionTimeSeconds < 0 ||
    completionTimeSeconds > 86400
  ) {
    return res.status(400).json({
      error: 'Invalid completion delay.',
    });
  }

  const board = {
    id: uuid(),
    title,
    size,
    completionTimeSeconds,
    lastCompletedAt: null,
    author: req.sessionUser.username,
    isSample: false,
    storage: 'database',
    squares: body.squares.map((sq, index) => ({
      id: index,
      title: String(sq.title || '').trim(),
      instructions: String(sq.instructions || ''),
      completed: Boolean(sq.completed),
    })),
  };

  const userBoards = getUserBoards(req.sessionUser.username);

  userBoards.set(board.id, board);

  return res.status(201).json({ board });
});

app.patch('/api/boards/:id', requireAuth, (req, res) => {
  const userBoards = getUserBoards(req.sessionUser.username);

  const existingBoard = userBoards.get(req.params.id);

  if (!existingBoard) {
    return res.status(404).json({
      error: 'Board not found.',
    });
  }

  const body = req.body || {};

  const title = String(body.title ?? existingBoard.title).trim();

  if (!title) {
    return res.status(400).json({
      error: 'Board title cannot be empty.',
    });
  }

  const completionTimeSeconds = Number(
    body.completionTimeSeconds ??
    existingBoard.completionTimeSeconds
  );

  if (
    !Number.isInteger(completionTimeSeconds) ||
    completionTimeSeconds < 0 ||
    completionTimeSeconds > 86400
  ) {
    return res.status(400).json({
      error: 'Invalid completion delay.',
    });
  }

  let squares = existingBoard.squares;

  if (body.squares !== undefined) {
    if (
      !Array.isArray(body.squares) ||
      body.squares.length !== existingBoard.size ** 2
    ) {
      return res.status(400).json({
        error: 'Invalid board squares.',
      });
    }

    squares = body.squares.map((sq, index) => ({
      id: index,
      title: String(sq.title || '').trim(),
      instructions: String(sq.instructions || ''),
      completed: Boolean(sq.completed),
    }));
  }

  const updatedBoard = {
    ...existingBoard,
    title,
    completionTimeSeconds,
    squares,
  };

  userBoards.set(existingBoard.id, updatedBoard);

  return res.json({
    board: updatedBoard,
  });
});


// Get a random inspirational quote
app.get('/api/quote', async (req, res) => {
  const apiKey = process.env.API_NINJAS_KEY;

  if (!apiKey) {
    console.error('API_NINJAS_KEY is not configured');

    return res.status(500).json({
      error: 'Quote service is not configured',
    });
  }

  try {
    const response = await fetch(
      'https://api.api-ninjas.com/v2/randomquotes?category=wisdom,inspirational',
      {
        method: 'GET',
        headers: {
          'X-Api-Key': apiKey,
        },
      }
    );

    if (!response.ok) {
      console.error('API Ninjas returned:', response.status);

      return res.status(502).json({
        error: 'Unable to retrieve quote',
      });
    }

    const data = await response.json();
    const firstQuote = Array.isArray(data) ? data[0] : data;

    return res.json({
      quote: firstQuote?.quote || null,
      author: firstQuote?.author || null,
    });

  } catch (error) {
    console.error('Quote request failed:', error);

    return res.status(500).json({
      error: 'Internal server error',
    });
  }
});


app.post('/api/auth/register', async (req, res) => {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '');

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }
  if (users.has(username)) {
    return res.status(409).json({ error: 'Username already exists. Try logging in.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: uuid(), username, passwordHash };
  users.set(username, user);

  const token = uuid();
  sessions.set(token, { username: user.username, createdAt: Date.now() });
  res.cookie(AUTH_COOKIE_NAME, token, cookieOptions());

  return res.status(201).json({ user: { id: user.id, username: user.username } });
});

app.post('/api/auth/login', async (req, res) => {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '');

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const user = users.get(username);
  if (!user) {
    return res.status(401).json({ error: 'Account not found. Register first.' });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  const token = uuid();
  sessions.set(token, { username: user.username, createdAt: Date.now() });
  res.cookie(AUTH_COOKIE_NAME, token, cookieOptions());

  return res.json({ user: { id: user.id, username: user.username } });
});

app.post('/api/auth/logout', (req, res) => {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (token) {
    sessions.delete(token);
  }
  res.clearCookie(AUTH_COOKIE_NAME, { path: '/' });
  return res.json({ ok: true });
});

app.get('/api/auth/me', (req, res) => {
  if (!req.sessionUser) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  return res.json({ user: { username: req.sessionUser.username } });
});
  
  app.listen(port, () => {
    console.log(`Listening on port ${port}`);
  });