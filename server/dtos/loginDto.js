import Joi from "joi";

const schema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(5).required(),
  remember: Joi.boolean().required(),
});

export default schema;
