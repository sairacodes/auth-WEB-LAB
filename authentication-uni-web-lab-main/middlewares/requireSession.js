const requireSession = (req, res, next) => {
  if (!req.session?.email) {
    return res.status(401).json({ message: 'Unauthorized. Please login first.' });
  }
  next();
};

export default requireSession;
