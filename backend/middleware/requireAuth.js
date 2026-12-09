import jwt from 'jsonwebtoken';

const getCookie = (cookieHeader, name) => {
  const entry = cookieHeader
    ?.split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${name}=`));

  if (!entry) {
    return '';
  }

  try {
    return decodeURIComponent(entry.slice(name.length + 1));
  } catch {
    return '';
  }
};

const requireAuth = (req, res, next) => {
  const token = getCookie(req.headers.cookie, 'token');
  if (!token || !process.env.JWT_SECRET) {
    return res.status(401).json({ message: 'Please log in to continue.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (typeof payload !== 'object' || typeof payload.id !== 'string') {
      return res.status(401).json({ message: 'Your session is invalid. Please log in again.' });
    }

    req.auth = { userId: payload.id, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ message: 'Your session expired. Please log in again.' });
  }
};

export const optionalAuth = (req, res, next) => {
  const token = getCookie(req.headers.cookie, 'token');
  if (!token || !process.env.JWT_SECRET) {
    req.auth = null;
    return next();
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.auth =
      typeof payload === 'object' && typeof payload.id === 'string'
        ? { userId: payload.id, role: payload.role }
        : null;
  } catch {
    req.auth = null;
  }

  return next();
};

export default requireAuth;
