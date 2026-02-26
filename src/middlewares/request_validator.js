const { StatusCodes } = require('http-status-codes');
const BadRequest = require('../errors/bad_request_error');

function validateRequest(schema) {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });
        
        if (error) {
            const errors = error.details.map(detail => detail.message);
            throw new BadRequest('Validation failed', true, errors);
        }
        
        next();
    };
}

function validateEmail(req, res, next) {
    const { email } = req.body;
    
    if (!email) {
        throw new BadRequest('email');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new BadRequest('email', true, 'Invalid email format');
    }
    
    next();
}

function validatePassword(req, res, next) {
    const { password } = req.body;
    
    if (!password) {
        throw new BadRequest('password');
    }
    
    if (password.length < 8) {
        throw new BadRequest('password', true, 'Password must be at least 8 characters long');
    }
    
    // Check for at least one uppercase, one lowercase, one number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
    if (!passwordRegex.test(password)) {
        throw new BadRequest('password', true, 'Password must contain at least one uppercase letter, one lowercase letter, and one number');
    }
    
    next();
}

module.exports = {
    validateRequest,
    validateEmail,
    validatePassword
};
