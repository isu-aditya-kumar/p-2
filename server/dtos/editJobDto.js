import Joi from "joi";

const schema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().min(3).max(1000).required(),
  location: Joi.string().min(3).max(400).required(),
  locationName: Joi.string().min(3).max(200).required(),
  salary: Joi.number().min(0).required(),
  jobType: Joi.string().valid("task", "day", "hour").required(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
  isNegotiable: Joi.boolean().required(),
  categories: Joi.array().items(Joi.string().min(3).max(100)).required(),
  existingImages: Joi.array().items(Joi.string().uri()),
});

export default schema;
