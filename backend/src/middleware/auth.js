import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { attachPermissions } from '../services/permissionResolver.js';

/**
 * Only full session tokens count as signed in. Single-purpose tokens (2FA login,
 * password reset, signup, report verification) carry a `purpose` and are rejected.
 */
function verifySessionToken(token) {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  if (decoded.purpose) throw new Error('Not a session token');
  return decoded;
}

export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return res.status(401).json({ message: 'Not authorized' });
  }
  try {
    const decoded = verifySessionToken(token);
    const user = await User.findById(decoded.id).select('-passwordHash');
    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'User not found or inactive' });
    }
    const { permissions } = await attachPermissions(user);
    req.user = user;
    req.userPermissions = permissions;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

export const optionalAuth = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return next();
  }
  try {
    const decoded = verifySessionToken(token);
    const user = await User.findById(decoded.id).select('-passwordHash');
    if (user?.isActive) req.user = user;
  } catch (_) {}
  next();
};
