import session from 'express-session';

const sessionConfig = session({
  secret: 'webAssignment',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60, // 1 hour
  },
});

export default sessionConfig;
