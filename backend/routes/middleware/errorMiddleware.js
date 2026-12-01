const errorHandler = (error, req, res, next) => {
  const status = error.status || error.statusCode || 500;
  const message = status >= 500 ? 'Internal server error.' : error.message;

  if (status >= 500) {
    console.error('Unhandled request error:', error);
  }

  res.status(status).json({ message });
};

export default errorHandler;