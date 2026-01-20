import joi from 'joi';
export const ProjectSchema = joi.object({
    name: joi.string().required(),
    description: joi.string().required(),
    imageurl: joi.string().optional(),
    projecturl: joi.string().uri().optional(),
    techstack: joi.array().items(joi.string()).required(),
    client: joi.string().optional(),
    role: joi.string().optional(),
    duration: joi.string().optional(),
});

