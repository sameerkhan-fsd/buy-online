// models/verifyToken.js
const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
  const token = req.header('Authorization') && req.header('Authorization').split(' ')[1];
  if (!token) {
    return res.status(403).send('Access denied');
  }

  jwt.verify(token, 'your_secret_key', (err, user) => {
    if (err) {
      return res.status(403).send('Invalid token');
    }
    req.user = user;  // Attach user data to the request object
    next();
  });
}

module.exports = verifyToken;
