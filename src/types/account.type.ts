
export interface Account {
    id: String,
    role_name: String,
    full_name: String,
    date_of_birth: Date,
    gender: String,
    address: String,
    email: String,
    phone_number: String,
    password: String,
    is_deleted: Boolean,
    avatar: String,
    message_from_system: [String],
    seen_message: [String]
};

export interface CreateAccountDto {
    id: String,
    role_name: String,
    full_name: String,
    date_of_birth: Date,
    gender: String,
    address: String,
    email: String,
    phone_number: String,
    password: String,
    is_deleted: Boolean,
    avatar: String,
    message_from_system: [String],
    seen_message: [String]
}