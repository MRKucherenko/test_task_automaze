const errorHandler = (err, req, res, next) => {
  const { statusCode = 500, message = 'Server Error' } = err;
  res.status(statusCode).json({ message });
};

export default errorHandler;