import PLMUser from '../db/PLMUser.js';

const configurePLM = (passport) => {
  passport.use('plm-local', PLMUser.createStrategy());

  // Shared serialize/deserialize for all strategies — stores only username
  passport.serializeUser((user, done) => {
    done(null, user.username);
  });

  passport.deserializeUser((username, done) => {
    done(null, { username });
  });
};

export default configurePLM;
