import customError from "../helpers/customError.js";

const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const message = error.details.map((detail) => detail.message).join(', ');

      next(customError(message, 400));
      return;
    }

    req.body = value;
    next();
  };
};

export default validate;