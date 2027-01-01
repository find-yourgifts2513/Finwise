const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Protects private routes by verifying the Bearer JWT token
 * and attaching the authenticated user (without password) to req.user.
 */
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized. Please log in to continue.' });
  }

  try {
    const secret = process.env.JWT_SECRET || 'finwise_dev_secret_change_me';
    const decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({ message: 'User account no longer exists.' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Session expired or invalid token. Please log in again.' });
  }
};

module.exports = { protect };
