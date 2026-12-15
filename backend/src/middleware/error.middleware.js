
const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.code === '23505') {
    if (err.constraint === 'users_email_key') {
      return res.status(409).json({
        message: 'This email is already registered.',
        statusCode: 409,
        status: 'fail'
      });
    }
  }

  if (err.code === '23514') {
    if (err.constraint === 'email_format') {
      return res.status(400).json({
        message: 'Please enter a valid email address.',
        statusCode: 400,
        status: 'fail'
      });
    }
  }

  const statusCode = err.statusCode || 500;
  const isOperationalError = err.statusCode;

  return res.status(statusCode).json({
    message: isOperationalError
      ? err.message
      : 'Internal server error',
    statusCode,
    status: err.status || 'error'
  });
};

export default errorHandler;