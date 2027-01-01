import mongoose from 'mongoose';
import { env } from './env.js';

let connection;

// Reuses one connection. On Vercel the same instance handles many requests,
// and opening a new connection each time would exhaust Atlas.
export function connectDb() {
  connection ??= mongoose
    .connect(env.mongoUri, { serverSelectionTimeoutMS: 8000 })
    .catch((error) => {
      connection = undefined;
      throw error;
    });
  return connection;
}