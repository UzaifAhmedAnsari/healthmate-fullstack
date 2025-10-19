import Joi from "joi";
import { register, login } from "../services/authService.js";
import { ok } from "../utils/responses.js";

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(64).required(),
  name: Joi.string().max(100).optional()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const registerHandler = async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) return next({ status: 400, message: "Validation error", details: error.details });
    const result = await register(value.email, value.password, value.name);
    res.status(201).json(
      ok({ user: { id: result.user.id, email: result.user.email, name: result.user.name }, token: result.token })
    );
  } catch (err) {
    next(err);
  }
};

export const loginHandler = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) return next({ status: 400, message: "Validation error", details: error.details });
    const result = await login(value.email, value.password);
    res.json(ok({ user: { id: result.user.id, email: result.user.email, name: result.user.name }, token: result.token }));
  } catch (err) {
    next(err);
  }
};