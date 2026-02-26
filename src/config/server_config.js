const dotenv = require('dotenv');

dotenv.config();

module.exports = {
    PORT: process.env.PORT || 3000,
    DB_URL: process.env.DB_URL,
    DB_USER: process.env.DB_USER,
    DB_NAME: process.env.DB_NAME,
    DB_PASS: process.env.DB_PASS,
    DB_ALTER: process.env.DB_ALTER === 'true',
    DB_FORCE: process.env.DB_FORCE === 'true',
    SALT_ROUNDS: parseInt(process.env.SALT_ROUNDS) || 10,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRY: process.env.JWT_EXPIRY || '24h',
    NODE_ENV: process.env.NODE_ENV || 'development',
    CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5174',
    COOKIE_SECURE: process.env.NODE_ENV === 'production'
}