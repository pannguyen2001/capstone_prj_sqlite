import { CreateAccountDto } from "@/types/account.type";
import Joi from "joi";


export default function validateCreateAccount(data: CreateAccountDto) {
    const schema = Joi.object({
        role_name: Joi.string().required(),
        full_name: Joi.string().min(3).max(50).required(),
        date_of_birth: Joi.date().required(),
        gender: Joi.string().required(),
        address: Joi.string().min(3).required(),
        email: Joi.string().email().required(),
        phone_number: Joi.string().min(10).max(20).required(),
        password: Joi.string().min(6).required(),
        is_deleted: Joi.boolean(),
        avatar: Joi.string(),
        message_from_system: Joi.array().items(Joi.string()),
        seen_message: Joi.array().items(Joi.string())
    })
    return schema.validate(data)
}