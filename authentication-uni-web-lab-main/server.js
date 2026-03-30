import express from 'express';
import mongoose from 'mongoose';
import passport from 'passport';

import sessionConfig from './config/sessionConfig.js';
import configurePassport from './config/passportConfig.js';
import configurePLM from './config/passportPLMConfig.js';
import sessionsRouter from './routes/sessions.routes.js';
import passportRouter from './routes/passport.routes.js';
import passportPLMRouter from './routes/passportPLM.routes.js';

const app = express();
const PORT = 3000;

// Connect to MongoDB
mongoose
  .connect('mongodb://localhost:27017/auth-uni-asgn')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(sessionConfig);

// Passport configured last - SerializeUser/deserializeUser
configurePassport(passport);
configurePLM(passport);
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/sessions', sessionsRouter);
app.use('/passport', passportRouter);
app.use('/passport-lm', passportPLMRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
