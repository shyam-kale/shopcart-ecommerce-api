const { StatusCodes, ReasonPhrases } = require('http-status-codes');
const logger = require('../config/logger');
const { NODE_ENV } = require('../config/server_config');

function errorHandler(err, req, res, next) {
    // Log the error
    logger.error('Error occurred', {
        error: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method,
        ip: req.ip
    });

    // Default error response
    const statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    const reason = err.reason || ReasonPhrases.INTERNAL_SERVER_ERROR;

    const errorResponse = {
        success: false,
        message: reason,
        error: {
            message: err.errorMessage || err.message
        }
    };

    // Include stack trace only in development
    if (NODE_ENV === 'development') {
        errorResponse.error.stack = err.stack;
    }

    return res.status(statusCode).json(errorResponse);
}

module.exports = errorHandler;
