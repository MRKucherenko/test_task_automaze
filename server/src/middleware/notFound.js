import customError from '../helpers/customError.js';

const notFound = (req, res, next) => {
  next(customError('Not Found', 404));
};

export default notFound;