import { query } from "../config/db.js";
import AppError from "../../utils/AppError.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { uploadApplicationDocuments } from "../services/user.service.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/'
};

export const getUserData = async (req, res) => {
  const id = req.user.id; 
  const result = await query(
    `SELECT user_id, name, email, 
    phone, role, is_active, created_at
    FROM users
    WHERE user_id = $1`,
    [id]
  );

  if (result.rows.length === 0)
    throw new AppError('User not found.', 404);

  const userData = result.rows[0];

  res.status(200).json({ user: userData });
}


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

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password)
    throw new AppError('All fields are required.', 400);

  const results = await query(
    `SELECT user_id, name, email, password_hash,
    phone, role, created_at, is_active
    FROM users
    WHERE email = $1`,
    [email.trim().toLowerCase()]
  );

  const user = results.rows[0];
  if (!user)
    throw new AppError('Invalid email or password.', 401);

  const isCorrectPassword = await bcrypt.compare(password, user.password_hash);

  if (!isCorrectPassword)
    throw new AppError('Invalid email or password.', 401);

  if (!user.is_active)
    throw new AppError('This account is inactive.', 403);

  if (!process.env.JWT_SECRET)
    throw new AppError('Authentication is not configured.', 500);

  const token = jwt.sign(
    { id: user.user_id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('app_token', token, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  res.status(200).json({
    message: 'Login successfully.',
    user: {
      name: user.name, email: user.email,
      phone: user.phone, role: user.role,
      createdAt: user.created_at, 
      isActive: user.is_active
    }
  })
}

export const logoutUser = async (req, res) => {
  res.clearCookie('app_token', cookieOptions);
  res.status(200).json({ message: 'Logged out.' })
}

export const fetchSellerData = async (req, res) => {
  const userId = req.user.id;

  const sellerRes = await query(
    `SELECT 
      store_username, store_name, 
      contact_email, contact_number,
      business_type, business_address, 
      tin_business_id, store_description,
      created_at
    FROM sellers
    WHERE user_id = $1`,
    [userId]
  );

  if (sellerRes.rows.length === 0) {
    const applicationDraftRes = await query(
      `SELECT
        store_name, business_type,
        business_address, tin_business_id,
        contact_number, store_description,
        government_id_url, business_permit_url,
        proof_of_address_url, tin_url, status, information_confirmed, updated_at
      FROM seller_applications
      WHERE user_id = $1`,
      [userId]
    );
    const applicationDraft = applicationDraftRes.rows[0];
    
    if (applicationDraft) {
      const applicationData = {
        storeName: applicationDraft.store_name,
        businessType: applicationDraft.business_type,
        businessAddress: applicationDraft.business_address,
        tinId: applicationDraft.tin_business_id,
        contactNumber: applicationDraft.contact_number,
        sellerDescription: applicationDraft.store_description,
        status: applicationDraft.status,
        informationConfirmed: applicationDraft.information_confirmed,
        submittedAt: applicationDraft.updated_at
      }

      const url = {
        governmentId: applicationDraft.government_id_url,
        businessPermit: applicationDraft.business_permit_url,
        proofAddress: applicationDraft.proof_of_address_url,
        tin: applicationDraft.tin_url,
      }

      return res.status(200).json({
        message: 'Your seller application is waiting. Pick up where you left off!',
        user: {
          ...applicationData, 
          url
        },
        isSeller: false
      })
    }
      return res.status(200).json({ 
        message: 'Ready to become a seller? Apply here!',
        user: null,
        isSeller: false 
      })
  }

  res.status(200).json({ 
    message: 'You can now manage your store and seller activities.',
    user: sellerRes.rows[0],
    isSeller: true
  });
}

export const saveDraftApplication = async (req, res) => {
  const body = req.body || {};

  const application = await uploadApplicationDocuments(req, body);

  res.status(200).json({ message: 'Application draft saved successfully.', application });
};
