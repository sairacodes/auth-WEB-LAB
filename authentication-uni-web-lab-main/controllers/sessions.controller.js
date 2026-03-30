import { faker } from '@faker-js/faker';

const login = (req, res) => {
  const { email, pass } = req.body;

  if (!email || !pass) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  req.session.email = email;
  req.session.pass = pass;

  res.status(200).json({ message: 'Login successful.', email });
};

const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to logout.' });
    }
    res.status(200).json({ message: 'Logged out successfully.' });
  });
};

const admin = (req, res) => {
  res.status(200).json({
    message: `Welcome, ${req.session.email}`,
  });
};

const getUsers = (req, res) => {
  const NUM_USERS = 20;
  const users = Array.from({ length: NUM_USERS }, () => ({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    username: faker.internet.username(),
    email: faker.internet.email(),
  }));

  res.status(200).json(users);
};

export { login, logout, admin, getUsers };
