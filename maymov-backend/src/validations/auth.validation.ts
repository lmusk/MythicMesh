import Joi from 'joi';

/**
 * Admin Authentication Validations
 */

export const login = {
  body: Joi.object().keys({
    email: Joi.string()
      .required()
      .email()
      .messages({
        'string.empty': 'Email is required',
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
      }),
    password: Joi.string()
      .required()
      .min(6)
      .messages({
        'string.empty': 'Password is required',
        'string.min': 'Password must be at least 6 characters long',
        'any.required': 'Password is required'
      }),
    keepSignedIn: Joi.boolean()
      .default(false)
      .messages({
        'boolean.base': 'keepSignedIn must be a boolean value'
      })
  })
};
