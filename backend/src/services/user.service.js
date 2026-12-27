import { query } from "../config/db.js";
import { uploadApplicationDocs, removeFiles } from "../middleware/uploadApplicationDocs.middleware.js";
import AppError from "../../utils/AppError.js";

const requiredFields = ['storeName', 'businessType', 'businessAddress', 'tinId', 'contactNumber', 'informationConfirmed'];

const documentColumns = {
  governmentId: 'government_id_url',
  businessPermit: 'business_permit_url',
  proofAddress: 'proof_of_address_url',
  tin: 'tin_url',
};

const locked = () => new AppError('This application can no longer be edited.', 409);

export async function uploadApplicationDocuments(req, body) {
  if (requiredFields.some((f) => typeof body[f] !== 'string' || !body[f].trim())) {
    throw new AppError('Please fill in all the required fields.', 400);
  }
  const userId = req.user.id;
  const description =
    typeof body.storeDescription === 'string' ? body.storeDescription.trim() || null : null;

  const existing = (await query(
    'SELECT * FROM seller_applications WHERE user_id = $1',
    [userId]
  )).rows[0];

  const user = (await query(
    'SELECT name FROM users WHERE user_id = $1',
    [userId]
  )).rows[0];

  if (existing && existing.status !== 'draft') throw locked();

  const paths = await uploadApplicationDocs(user.name, userId, req.files);
  let application;

  try {
    const result = await query(
      `INSERT INTO seller_applications (
        user_id,
        store_name,
        business_type,
        business_address,
        tin_business_id,
        contact_number,
        information_confirmed,
        store_description,
        government_id_url,
        business_permit_url,
        proof_of_address_url,
        tin_url,
        status,
        submitted_at
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,
        $13::varchar(20),
        CASE WHEN $13::varchar(20) = 'pending' THEN NOW() ELSE NULL END
      )
      ON CONFLICT (user_id)
      DO UPDATE SET
        store_name = EXCLUDED.store_name,
        business_type = EXCLUDED.business_type,
        business_address = EXCLUDED.business_address,
        tin_business_id = EXCLUDED.tin_business_id,
        contact_number = EXCLUDED.contact_number,
        store_description = EXCLUDED.store_description,

        government_id_url = COALESCE(
          EXCLUDED.government_id_url,
          seller_applications.government_id_url
        ),
        business_permit_url = COALESCE(
          EXCLUDED.business_permit_url,
          seller_applications.business_permit_url
        ),
        proof_of_address_url = COALESCE(
          EXCLUDED.proof_of_address_url,
          seller_applications.proof_of_address_url
        ),
        tin_url = COALESCE(
          EXCLUDED.tin_url,
          seller_applications.tin_url
        ),
        status = COALESCE(
          EXCLUDED.status,
          seller_applications.status
        ),
        submitted_at = CASE
          WHEN EXCLUDED.status = 'pending' THEN NOW()
          ELSE seller_applications.submitted_at
        END,
        information_confirmed = COALESCE(
          EXCLUDED.information_confirmed,
          seller_applications.information_confirmed
        ),
        updated_at = NOW()
      WHERE seller_applications.status = 'draft'
      RETURNING *`,
      [
        userId,
        ...requiredFields.map((f) => body[f].trim()),
        description,
        ...Object.keys(documentColumns).map(
          (field) => paths[field] || null
        ),
        body.status ?? 'draft'
      ]
    );

    application = result.rows[0];
    if (!application) throw locked();
  } catch (error) {
    await removeFiles(Object.values(paths));
    if (error.code === '23505') {
      throw new AppError('Some details are already used by another application.', 409);
    }
    throw error;
  }

  await removeFiles(
    Object.keys(paths).map((field) => existing?.[documentColumns[field]])
  );

  return application;
}
