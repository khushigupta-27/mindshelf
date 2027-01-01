import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import User from '../models/User.js';
import { HttpError } from './error.js';

const COOKIE = 'mindshelf_session';
const WEEK_IN_SECONDS = 7 * 24 * 60 * 60;

const cookieOptions = () => ({
  httpOnly: true, // JavaScript in the page cannot read it
  sameSite: 'lax', // other sites cannot send it with their form posts
  secure: env.isProduction, // HTTPS only once deployed
  path: '/',
});

export function startSession(res, user) {
  const token = jwt.sign({}, env.jwtSecret, { subject: user.id, expiresIn: WEEK_IN_SECONDS });
  res.cookie(COOKIE, token, { ...cookieOptions(), maxAge: WEEK_IN_SECONDS * 1000 });
}

export function endSession(res) {
  res.clearCookie(COOKIE, cookieOptions());
}

// Sets req.user when the session is valid, and leaves it empty otherwise
export async function loadUser(req, res, next) {
  const token = req.cookies[COOKIE];
  if (!token) return next();

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    return next();
  }
  req.user = await User.findById(payload.sub);
  next();
}

export function requireUser(req, res, next) {
  if (!req.user) throw new HttpError(401, 'Please log in.');
  next();
}