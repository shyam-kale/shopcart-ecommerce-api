const { StatusCodes } = require('http-status-codes');
const db = require('../config/db_config');

async function healthCheck(req, res) {
    const health = {
        uptime: process.uptime(),
        timestamp: Date.now(),
        status: 'OK',
        checks: {
            database: 'unknown'
        }
    };

    try {
        await db.authenticate();
        health.checks.database = 'connected';
    } catch (error) {
        health.checks.database = 'disconnected';
        health.status = 'DEGRADED';
    }

    const statusCode = health.status === 'OK' ? StatusCodes.OK : StatusCodes.SERVICE_UNAVAILABLE;
    
    return res.status(statusCode).json(health);
}

async function readinessCheck(req, res) {
    try {
        await db.authenticate();
        return res.status(StatusCodes.OK).json({ ready: true });
    } catch (error) {
        return res.status(StatusCodes.SERVICE_UNAVAILABLE).json({ ready: false });
    }
}

module.exports = {
    healthCheck,
    readinessCheck
};
