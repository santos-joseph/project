import Joi from 'joi';

export const validateRegister = (data) => {
  const schema = Joi.object({
    name: Joi.string().required().trim(),
    email: Joi.string().email().required().lowercase(),
    password: Joi.string().min(6).required(),
    confirmPassword: Joi.string().valid(Joi.ref('password')).required(),
  });

  return schema.validate(data);
};

export const validateLogin = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required().lowercase(),
    password: Joi.string().required(),
  });

  return schema.validate(data);
};

export const validateCategory = (data) => {
  const schema = Joi.object({
    name: Joi.string().required().trim(),
    limit: Joi.number().min(0),
    color: Joi.string().pattern(/^#[0-9A-F]{6}$/i),
    type: Joi.string().valid('income', 'expense', 'both'),
  });

  return schema.validate(data);
};

export const validateTransaction = (data) => {
  const schema = Joi.object({
    description: Joi.string().required().trim(),
    amount: Joi.number().positive().required(),
    type: Joi.string().valid('income', 'expense').required(),
    categoryId: Joi.string().required(),
    date: Joi.date().required(),
    status: Joi.string().valid('paid', 'pending', 'scheduled', 'canceled'),
    nature: Joi.string().valid('actual', 'expected'),
    notes: Joi.string().trim(),
  });

  return schema.validate(data);
};

export const validateGoal = (data) => {
  const schema = Joi.object({
    name: Joi.string().required().trim(),
    targetAmount: Joi.number().positive().required(),
    deadline: Joi.date().required(),
    color: Joi.string().pattern(/^#[0-9A-F]{6}$/i),
  });

  return schema.validate(data);
};

export const validateUpdateUser = (data) => {
  const schema = Joi.object({
    name: Joi.string().trim(),
    currency: Joi.string().valid('USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'INR'),
    language: Joi.string().valid('en', 'es', 'fr', 'de', 'pt', 'zh', 'ja'),
    darkMode: Joi.boolean(),
    enableExpected: Joi.boolean(),
    enableAlerts: Joi.boolean(),
    geminiApiKey: Joi.string().trim(),
  });

  return schema.validate(data);
};
