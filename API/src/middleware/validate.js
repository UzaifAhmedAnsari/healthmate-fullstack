export const validateBody = (schema) => {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) return next({ status: 400, message: "Validation error", details: error.details });
    req.body = value;
    next();
  };
};