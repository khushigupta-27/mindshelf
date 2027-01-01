import app from './app.js';
import { connectDb } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDb();
  app.listen(env.port, () => {
    console.log(`API ready on http://localhost:${env.port}`);
  });
} catch (error) {
  console.error('Could not start the server:', error.message);
  process.exit(1);
}