import Joi from "joi";

const schema = Joi.object({
  rate: Joi.number().min(1).max(5).required(),
  comment: Joi.string().min(5).required(),
});

export default schema;
