const { validateStudent, validateStudentUpdate } = require('../validators/studentValidator');

const validationMiddleware = (isUpdate = false) => {
  return (req, res, next) => {
    const validator = isUpdate ? validateStudentUpdate : validateStudent;
    const { error } = validator(req.body);

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    next();
  };
};

module.exports = validationMiddleware;
