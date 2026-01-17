const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  if (err.name === 'CastError') {
    error.message = `Resource not found`;
    return res.status(404).json({ success: false, message: error.message });
  }

  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
    error.message = message;
    return res.status(400).json({ success: false, message: error.message });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    error.message = `Duplicate field value: ${field}`;
    return res.status(400).json({ success: false, message: error.message });
  }

  return res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Server Error',
  });
};

export default errorHandler;
