import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const tokenCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 24 * 60 * 60 * 1000,
  path: '/',
};

const createToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured.');
  }

  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

const serializeUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
});

export const register = async (req, res) => {
  const { name, email, password } = req.body ?? {};
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is not configured.');
    return res.status(500).json({ message: 'Authentication is not configured.' });
  }

  if (
    !normalizedName ||
    normalizedName.length > 100 ||
    !emailPattern.test(normalizedEmail) ||
    typeof password !== 'string' ||
    password.length < 6 ||
    Buffer.byteLength(password, 'utf8') > 72
  ) {
    return res.status(400).json({
      message: 'Enter a name, valid email, and password between 6 and 72 bytes.',
    });
  }

  try {
    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12),
    });
    const token = createToken(user);

    return res
      .cookie('token', token, tokenCookieOptions)
      .status(201)
      .json({
        message: 'Account created successfully.',
        user: serializeUser(user),
      });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    console.error('Registration failed:', error);
    return res.status(500).json({ message: 'Registration failed. Please try again.' });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body ?? {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is not configured.');
    return res.status(500).json({ message: 'Authentication is not configured.' });
  }

  if (!emailPattern.test(normalizedEmail) || typeof password !== 'string' || !password) {
    return res.status(400).json({ message: 'Enter a valid email and password.' });
  }

  try {
    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Email or password is incorrect.' });
    }

    const token = createToken(user);
    return res
      .cookie('token', token, tokenCookieOptions)
      .status(200)
      .json({
        message: 'Login successful.',
        user: serializeUser(user),
      });
  } catch (error) {
    console.error('Login failed:', error);
    return res.status(500).json({ message: 'Login failed. Please try again.' });
  }
};

export const getCurrentUser = async (req, res) => {
  if (!req.auth) {
    res.setHeader('Cache-Control', 'no-store');
    return res.json({ user: null });
  }

  try {
    const user = await User.findById(req.auth.userId);
    if (!user) {
      res.setHeader('Cache-Control', 'no-store');
      return res.json({ user: null });
    }

    res.setHeader('Cache-Control', 'no-store');
    return res.json({ user: serializeUser(user) });
  } catch (error) {
    console.error('Unable to load current user:', error);
    return res.status(500).json({ message: 'Unable to load your account.' });
  }
};

export const logout = (req, res) =>
  res
    .clearCookie('token', {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    })
    .json({ message: 'Logged out successfully.' });