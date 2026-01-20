import joi from 'joi';
export const UserSchema = joi.object({
    username: joi.string().required(),
    email: joi.string().email().required(),
    password: joi.string().min(8).required(),
});

export const loginUserSchema = joi.object({
    email: joi.string().email().required(),
    password: joi.string().min(8).required(),
});

    