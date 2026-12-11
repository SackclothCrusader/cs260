const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const { v4: uuid } = require('uuid');
const AUTH_COOKIE_NAME = 'beboard_token';

// Use port 4000 for local development
const port = process.argv.length > 2 ? process.argv[2] : 4000;

// Serve static files from the public directory
app.use(express.static('public'));


app.use(express.json());
app.use(cookieParser());

// Replace with your database or persistent store as you expand endpoints
const users = new Map(); // username -> { id, username, passwordHash }
const sessions = new Map(); // token -> { username, createdAt }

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