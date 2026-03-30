import passport from 'passport';
import User from '../db/User.js';

const signup = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  try {
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(409).json({ message: 'User already exists.' });
    }

    const record = new User();
    record.username = username;
    record.password = record.hashPassword(password);
    const saved = await record.save();

    res.status(201).json({ message: 'User created.', username: saved.username });
  } catch (err) {
    res.status(500).json({ message: 'Database error.', error: err.message });
  }
};

const login = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(401).json({ message: info?.message || 'Authentication failed.' });
    }

    req.logIn(user, (err) => {
      if (err) return next(err);
      res.status(200).json({ message: 'Login successful.', username: user.username });
    });
  })(req, res, next);
};

const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.status(200).json({ message: 'Logged out successfully.' });
  });
};

const profile = (req, res) => {
  res.status(200).json({ message: `Welcome, ${req.user.username}` });
};

export { signup, login, logout, profile };
