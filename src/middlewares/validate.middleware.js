const ApiError = require('../utils/ApiError');

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });

  if (!result.success) {
    const errors = result.error.errors.map((error) => ({
      path: error.path.join('.'),
      message: error.message,
    }));

    return next(new ApiError(400, 'Validation failed', errors));
  }

  req.body = result.data.body || req.body;
  req.params = result.data.params || req.params;
  req.query = result.data.query || req.query;
  return next();
};

module.exports = validate;
