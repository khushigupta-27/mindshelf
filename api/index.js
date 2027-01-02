import app from '../server/src/app.js';
import { connectDb } from '../server/src/config/db.js';

// Vercel runs this file for every /api request. Locally, server/src/index.js is used instead.
export default async function handler(req, res) {
  try {
    await connectDb();
  } catch (error) {
    console.error('Database connection failed:', error.message);
    res.status(503).json({ message: 'The service is starting. Please try again in a moment.' });
    return;
  }
  app(req, res);
}