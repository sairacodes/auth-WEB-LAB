import { Strategy as LocalStrategy } from 'passport-local';
import User from '../db/User.js';

const configurePassport = (passport) => {
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const doc = await User.findOne({ username });

        if (!doc) {
          return done(null, false, { message: 'User not found.' });
        }

        const valid = doc.comparePassword(password, doc.password);
        if (!valid) {
          return done(null, false, { message: 'Incorrect password.' });
        }

        return done(null, { username: doc.username });
      } catch (err) {
        return done(err);
      }
    })
  );
};

export default configurePassport;
