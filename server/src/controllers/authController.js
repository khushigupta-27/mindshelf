import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { endSession, startSession } from '../middleware/auth.js';
import { HttpError } from '../middleware/error.js';
import User from '../models/User.js';
import { parseContact } from '../utils/contact.js';

const ROUNDS = 12;
// Compared against when the account does not exist, so both cases take equally long
const DUMMY_HASH = bcrypt.hashSync('no-such-account', ROUNDS);

const name = z.string('Enter your name.').trim().min(1, 'Enter your name.').max(60, 'Use a shorter name.');

const contact = z.string('Enter your email or mobile number.').transform((value, ctx) => {
  const parsed = parseContact(value);
  if (!parsed) {
    ctx.addIssue({ code: 'custom', message: 'Enter a valid email or mobile number.' });
    return z.NEVER;
  }
  return parsed;
});

const signupSchema = z.object({
  name,
  contact,
  password: z
    .string('Enter a password.')
    .min(8, 'Use a password with at least 8 characters.')
    // bcrypt ignores everything after 72 bytes, so refuse it instead
    .refine((value) => Buffer.byteLength(value) <= 72, 'Use a shorter password.'),
});

const loginSchema = z.object({
  contact,
  password: z.string('Enter your password.').min(1, 'Enter your password.'),
});

const profileSchema = z.object({ name });

export async function signup(req, res) {
  const data = signupSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(data.password, ROUNDS);

  try {
    const user = await User.create({ name: data.name, ...data.contact, passwordHash });
    startSession(res, user);
    res.status(201).json({ user: user.toPublic() });
  } catch (error) {
    // 11000 is MongoDB's code for "this unique value already exists"
    if (error.code === 11000) {
      throw new HttpError(409, 'An account with this email or mobile already exists.');
    }
    throw error;
  }
}

export async function login(req, res) {
  const data = loginSchema.parse(req.body);
  const user = await User.findOne(data.contact).select('+passwordHash');
  const matches = await bcrypt.compare(data.password, user?.passwordHash ?? DUMMY_HASH);

  // One message for both cases, so nobody can use it to find out who has an account
  if (!user || !matches) throw new HttpError(401, 'Those details do not match an account.');

  startSession(res, user);
  res.json({ user: user.toPublic() });
}

export function logout(req, res) {
  endSession(res);
  res.status(204).end();
}

export function me(req, res) {
  res.json({ user: req.user?.toPublic() ?? null });
}

export async function updateMe(req, res) {
  req.user.name = profileSchema.parse(req.body).name;
  await req.user.save();
  res.json({ user: req.user.toPublic() });
}