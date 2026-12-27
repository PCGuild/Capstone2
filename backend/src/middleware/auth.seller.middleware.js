import AppError from '../../utils/AppError.js';
import { query } from '../config/db.js';
import { getAuthenticatedUser } from './auth.middleware.js';

export default async function authenticateSeller(req, res, next) {
  try {
    req.user = await getAuthenticatedUser(req);

    const seller = (
      await query(
        `SELECT seller_id, user_id, store_name, store_username
         FROM sellers
         WHERE user_id = $1`,
        [req.user.id]
      )
    ).rows[0];

    if (!seller) { 
      throw new AppError('Seller access is required.', 403);
    }

    req.seller = seller;
    next();
  } catch (error) {
    next(error);
  }
}
