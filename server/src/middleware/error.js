import { ZodError } from 'zod';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function notFound(req, res) {
  res.status(404).json({ message: 'Not found' });
}

// Express recognises error handlers by their four arguments, so keep _next
// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, _next) {
  if (error instanceof ZodError) {
    return res.status(400).json({ message: error.issues[0].message });
  }

  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  res.status(status).json({
    message: status >= 500 ? 'Something went wrong. Please try again.' : error.message,
  });
}