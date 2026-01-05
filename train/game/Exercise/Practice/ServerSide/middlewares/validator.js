import Joi from "joi"

export const createPostSchema=Joi.object({
    title:Joi.string().min(3).max(60).required(),
    description:Joi.string().min(6).max(700).required(),
     userId:Joi.string().required()
})





