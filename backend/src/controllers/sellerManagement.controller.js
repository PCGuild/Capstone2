import { query } from "../config/db.js";
import AppError from "../../utils/AppError.js";
import makeUsername from "../../utils/makeUsername.js";

export const approveSellerApplication = async (req, res) => {
  const userId = Number(req.params.userId);

  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError("Invalid user ID.", 400);
  }

  const application = (
    await query(
      `SELECT id, user_id, store_name, contact_number, business_type,
              tin_business_id, store_description
       FROM seller_applications
       WHERE user_id = $1 AND status = 'pending'`,
      [userId]
    )
  ).rows[0];

  if (!application) {
    throw new AppError("Pending seller application not found.", 404);
  }

  const storeUsername = makeUsername(application.store_name, application.id);

  const result = await query(
    `WITH approved_application AS (
       UPDATE seller_applications
       SET status = 'approved', updated_at = NOW()
       WHERE id = $1 AND user_id = $2 AND status = 'pending'
       RETURNING id, user_id, store_name, contact_number,
                 business_type, business_address, tin_business_id, store_description
     )
     INSERT INTO sellers (
       user_id, application_id, store_username, store_name,
       contact_number, business_type, business_address, tin_business_id, store_description
     )
     SELECT user_id, id, $3, store_name,
            contact_number, business_type, business_address, tin_business_id, store_description
     FROM approved_application
     RETURNING *`,
    [application.id, userId, storeUsername]
  );

  const seller = result.rows[0];
  if (!seller) {
    throw new AppError("Seller application is no longer pending.", 409);
  }

  res.status(200).json({
    message: "Seller application approved successfully.",
    seller,
  });
};

export const rejectSellerApplication = async (req, res) => {
  const userId = Number(req.params.userId);

  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError("Invalid user ID.", 400);
  }

  const application = (
    await query(
      `UPDATE seller_applications
       SET status = 'rejected', updated_at = NOW()
       WHERE user_id = $1 AND status = 'pending'
       RETURNING *`,
      [userId]
    )
  ).rows[0];

  if (!application) {
    throw new AppError("Pending seller application not found.", 404);
  }

  res.status(200).json({
    message: "Seller application rejected successfully.",
    application,
  });
};
