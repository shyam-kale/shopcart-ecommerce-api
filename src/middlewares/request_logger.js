const logger = require('../config/logger');
const { v4: uuidv4 } = require('uuid');

function requestLogger(req, res, next) {
    // Generate unique request ID
    req.id = uuidv4();
    
    const startTime = Date.now();
    
    // Log request
    logger.info('Incoming request', {
        requestId: req.id,
        method: req.method,
        path: req.path,
        ip: req.ip,
        userAgent: req.get('user-agent')
    });

    // Log response
    res.on('finish', () => {
        const duration = Date.now() - startTime;
        logger.info('Request completed', {
            requestId: req.id,
            method: req.method,
            path: req.path,
            statusCode: res.statusCode,
            duration: `${duration}ms`
        });
    });

    next();
}

module.exports = requestLogger;
