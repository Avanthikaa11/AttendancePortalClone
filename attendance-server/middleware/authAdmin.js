// const jwt = require('jsonwebtoken');

// module.exports = function (req, res, next) {
//   const authHeader = req.headers.authorization;
//   if (!authHeader) return res.status(401).json({ message: 'No token' });

//   const token = authHeader.split(' ')[1];
//   if (!token) return res.status(401).json({ message: 'No token' });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.admin = decoded; // contains adminId
//     next();
//   } catch (err) {
//     return res.status(401).json({ message: 'Token invalid' });
//   }
// };

// server/middleware/authAdmin.js
const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'No token' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Set req.admin and normalize id property so code can use req.admin.id
    req.admin = decoded;
    if (decoded.adminId && !decoded.id) req.admin.id = decoded.adminId;
    // optional: ensure role is admin (safety)
    if (req.admin.role && req.admin.role !== 'admin') {
      return res.status(403).json({ message: 'Not an admin' });
    }
    next();
  } catch (err) {
    console.error('authAdmin verify error', err && err.message ? err.message : err);
    return res.status(401).json({ message: 'Token invalid' });
  }
};
