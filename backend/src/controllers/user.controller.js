import { query } from "../config/db.js";
import AppError from "../../utils/AppError.js";
import bcrypt from "bcryptjs";

export const signupUser = async (req, res) => {
  const { name, email, phone, password, confirmPassword } = req.body;
  
  if (!name || !email || !password || !confirmPassword)
    throw new AppError('All fields are required!', 400);

  if (password !== confirmPassword)
    throw new AppError('Passwords do not match!', 400);


  const isEmailExists = await query(
    `SELECT email FROM users
    WHERE email = $1`,
    [email]
  );

  let isNumberExists;

  if (phone) {
    isNumberExists = await query(
      `SELECT phone FROM users
      WHERE phone = $1`,
      [phone]
    )
  }

  if (isEmailExists.rows.length > 0)
    throw new AppError('This email is already registered.', 409)
  
  if (isNumberExists?.rows.length > 0)
    throw new AppError('This phone number is already registered. Please use a different one.', 409);

  const hashedPassword = await bcrypt.hash(password, 10);

  const results = await query(
    `INSERT INTO users
    (name, email, password_hash, phone)
    VALUES ($1, $2, $3, $4)
    RETURNING user_id, name, email, phone`,
    [name, email, hashedPassword, phone || null]
  )

  res.status(201).json({
    message: `Welcome to PCGuild, ${results.rows[0].name}! Your account has been created successfully.`,
    user: results.rows[0]
  })
}

