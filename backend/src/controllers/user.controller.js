import { query } from "../config/db.js";
import bcrypt from "bcryptjs";

export const signupUser = async (req, res) => {
  try {
    const { name, email, phone, password, confirmPassword } = req.body;
    
    if (!name || !email || !password || !confirmPassword)
      return res.status(400).json({ message: 'All fields are required.' });

    if (password !== confirmPassword)
      return res.status(400).json({ message: 'Passwords do not match.' })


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
      return res.status(409).json({ message: 'This email is already registered.' })
    
    if (isNumberExists?.rows.length > 0)
      return res.status(409).json({
        message: 'This phone number is already registered. Please use a different one.'
      });
 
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
  } catch (err) {
    console.log('error in signupUser controller.', err);
    if (err.code === '23505') {
      return res.status(409).json({
        message: 'Email or phone number is already taken.'
      });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
}

