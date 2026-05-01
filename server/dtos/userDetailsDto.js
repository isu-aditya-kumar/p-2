import Joi from "joi";

const schema = Joi.object({
  fName: Joi.string().required(),
  lName: Joi.string().required(),
  about: Joi.string(),
  jobTitle: Joi.string(),
});

export default schema;
