import dotenv from 'dotenv';
dotenv.config();

console.log(process.env.JWT_PASSWORD);

if (!process.env.JWT_PASSWORD) {
    throw new Error("not defined in the environment variables.");
}

export const JWT_PASSWORD = process.env.JWT_PASSWORD;