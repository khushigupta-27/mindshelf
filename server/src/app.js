import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import { errorHandler, notFound } from './middleware/error.js';
import authRoutes from './routes/auth.js';

const app = express();

app.set('trust proxy', 1); // Vercel sits in front, so read the real client IP
app.use(helmet());
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.use('/api/auth', authRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;