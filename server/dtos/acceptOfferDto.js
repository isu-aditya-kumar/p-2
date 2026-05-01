import Joi from "joi";

const schema = Joi.object({
  offerId: Joi.string().required(),
});

export default schema;
