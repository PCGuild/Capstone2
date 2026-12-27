import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';
import AppError from '../../utils/AppError.js';

export async function getAuthenticatedUser(req) {
  if (!process.env.JWT_SECRET) {
    throw new AppError('Authentication is not configured.', 500);
  }

  const token = req.cookies?.app_token;
  if (!token) {
    throw new AppError('Unauthorized. No token provided.', 401);
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError('Invalid or expired token.', 401);
  }

  if (!payload || typeof payload !== 'object' || !Number.isInteger(payload.id) || payload.id <= 0) {
    throw new AppError('Invalid or expired token.', 401);
  }

  const user = (
    await query(
      'SELECT user_id, is_active FROM users WHERE user_id = $1',
      [payload.id]
    )
  ).rows[0];

  if (!user) {
    throw new AppError('User account not found.', 401);
  }
  if (!user.is_active) {
    throw new AppError('This account is inactive.', 403);
  }

  return { id: user.user_id };
}

export default async function authenticate(req, res, next) {
  try {
    req.user = await getAuthenticatedUser(req);
    next();
  } catch (error) {
    next(error);
  }
}
