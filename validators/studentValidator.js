const Joi = require('joi');

const studentValidationSchema = Joi.object({
  roll_number: Joi.string()
    .pattern(/^[0-9]{4}[A-Z]{2,3}[0-9]{3}$/)
    .required()
    .messages({
      'string.pattern.base': 'Roll number must be in format: YYYY[STREAM][XXX] (e.g., 2021CS001)',
      'any.required': 'Roll number is required'
    }),
  
  first_name: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.min': 'First name must be at least 2 characters long',
      'string.max': 'First name cannot exceed 100 characters',
      'any.required': 'First name is required'
    }),
  
  last_name: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.min': 'Last name must be at least 2 characters long',
      'string.max': 'Last name cannot exceed 100 characters',
      'any.required': 'Last name is required'
    }),
  
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
  
  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .optional()
    .messages({
      'string.pattern.base': 'Phone number must be 10 digits'
    }),
  
  stream: Joi.string()
    .valid(
      'Computer Science',
      'Mechanical',
      'Electrical',
      'Production',
      'Electronics and Communication',
      'Metallurgical',
      'Civil',
      'Others'
    )
    .required()
    .messages({
      'any.only': 'Invalid stream selected',
      'any.required': 'Stream is required'
    }),
  
  year_of_study: Joi.number()
    .integer()
    .min(1)
    .max(5)
    .required()
    .messages({
      'number.min': 'Year of study must be between 1 and 5',
      'number.max': 'Year of study must be between 1 and 5',
      'any.required': 'Year of study is required'
    }),
  
  date_of_birth: Joi.date()
    .max('now')
    .optional()
    .messages({
      'date.max': 'Date of birth cannot be in the future'
    }),
  
  gender: Joi.string()
    .valid('Male', 'Female', 'Other')
    .optional()
    .messages({
      'any.only': 'Gender must be Male, Female, or Other'
    }),
  
  address: Joi.string()
    .max(500)
    .optional()
    .messages({
      'string.max': 'Address cannot exceed 500 characters'
    }),
  
  city: Joi.string()
    .max(100)
    .optional()
    .messages({
      'string.max': 'City name cannot exceed 100 characters'
    }),
  
  state: Joi.string()
    .max(100)
    .optional()
    .messages({
      'string.max': 'State name cannot exceed 100 characters'
    }),
  
  pincode: Joi.string()
    .pattern(/^[0-9]{6}$/)
    .optional()
    .messages({
      'string.pattern.base': 'Pincode must be 6 digits'
    })
});

const studentUpdateValidationSchema = Joi.object({
  roll_number: Joi.string()
    .pattern(/^[0-9]{4}[A-Z]{2,3}[0-9]{3}$/)
    .optional(),
  
  first_name: Joi.string()
    .min(2)
    .max(100)
    .optional(),
  
  last_name: Joi.string()
    .min(2)
    .max(100)
    .optional(),
  
  email: Joi.string()
    .email()
    .optional(),
  
  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .optional(),
  
  stream: Joi.string()
    .valid(
      'Computer Science',
      'Mechanical',
      'Electrical',
      'Production',
      'Electronics and Communication',
      'Metallurgical',
      'Civil',
      'Others'
    )
    .optional(),
  
  year_of_study: Joi.number()
    .integer()
    .min(1)
    .max(5)
    .optional(),
  
  date_of_birth: Joi.date()
    .max('now')
    .optional(),
  
  gender: Joi.string()
    .valid('Male', 'Female', 'Other')
    .optional(),
  
  address: Joi.string()
    .max(500)
    .optional(),
  
  city: Joi.string()
    .max(100)
    .optional(),
  
  state: Joi.string()
    .max(100)
    .optional(),
  
  pincode: Joi.string()
    .pattern(/^[0-9]{6}$/)
    .optional()
}).min(1);

const validateStudent = (data) => {
  return studentValidationSchema.validate(data, { abortEarly: false });
};

const validateStudentUpdate = (data) => {
  return studentUpdateValidationSchema.validate(data, { abortEarly: false });
};

module.exports = {
  validateStudent,
  validateStudentUpdate
};
