// // middleware/authEmployee.js
// const jwt = require('jsonwebtoken');

// module.exports = function (req, res, next) {
//   try {
//     const auth = req.headers.authorization || '';
//     if (!auth.startsWith('Bearer ')) return res.status(401).json({ message: 'No token provided' });
//     const token = auth.split(' ')[1];
//     const payload = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = payload; // payload may contain { id, role }
//     next();
//   } catch (err) {
//     console.error('Auth error', err.message);
//     return res.status(401).json({ message: 'Invalid token' });
//   }
// };

// middleware/authEmployee.js
const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  try {
    const auth = req.headers.authorization || '';
    if (!auth.startsWith('Bearer ')) return res.status(401).json({ message: 'No token provided' });
    const token = auth.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // payload contains { id, role } as before
    next();
  } catch (err) {
    console.error('Auth error', err.message);
    return res.status(401).json({ message: 'Invalid token' });
  }
};
