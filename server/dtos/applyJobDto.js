import Joi from "joi";

const schema = Joi.object({
  note: Joi.string().optional(),
  jobType: Joi.string().valid("task", "day", "hour").optional(),
  salary: Joi.number().min(0).optional(),
});

export default schema;
