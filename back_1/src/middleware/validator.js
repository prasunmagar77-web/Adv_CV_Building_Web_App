const z = require("zod");

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedErrror = z.formatError(error);
      return res.status(400).json({
        msg: `error: ${formattedErrror}`,
      });
    }
    return res.status(400).json({ msg: error.message });
  }
};

module.exports = validate;
