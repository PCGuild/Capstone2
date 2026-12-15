import jwt from 'jsonwebtoken';

const authentication = async (req, res, next) => {
  try {
    if (!process.env.JWT_SECRET)
      return res.status(500).json({ message: 'Authentication is not configured.' });

    const token = req.cookies?.app_token;

    if (!token)
      return res.status(401).json({
        message: 'Unauthorized. No token provided.'
      });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload || typeof payload !== 'object' || !Number.isInteger(Number(payload.id)))
      return res.status(401).json({ message: 'Invalid or expired token.' });

    req.user = { id: Number(payload.id) };

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token.'
    });
  }
};

export default authentication;
