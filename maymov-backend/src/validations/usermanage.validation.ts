import Joi from 'joi';

export const getUsers = Joi.object({
  pagenation: Joi.object().required()
});

export const createUser = Joi.object({
  pagenation: Joi.object().required(),
  user: Joi.object().required()
});

export const updateUser = Joi.object({
  pagenation: Joi.object().required(),
  user: Joi.object().required()
});

export const deleteUser = Joi.object({
  pagenation: Joi.object().required(),
  _id: Joi.string().required()
});

export const resetUserPass = Joi.object({
  _id: Joi.string().required(),
  password: Joi.string().required()
});
