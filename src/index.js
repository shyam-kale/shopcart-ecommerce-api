const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const responseTime = require('response-time');
const cors = require('cors');
const helmet = require('helmet');

// Load environment variables first
require('dotenv').config();

// Validate environment variables before starting
const { validateEnv } = require('./config/env_validator');
validateEnv();

const { PORT, DB_ALTER, DB_FORCE, NODE_ENV, CORS_ORIGIN } = require('./config/server_config');
const logger = require('./config/logger');
const ApiRouter = require('./routes/api_router');
const { healthCheck, readinessCheck } = require('./controllers/health_controller');
const errorHandler = require('./middlewares/error_handler');
const requestLogger = require('./middlewares/request_logger');
const { apiLimiter } = require('./middlewares/rate_limiter');

const db = require('./config/db_config');
const { syncDbInOrder } = require('./models');

const app = express();

// Security middleware - relaxed CSP for development
app.use(helmet({
    contentSecurityPolicy: NODE_ENV === 'production' ? undefined : false
}));

// CORS configuration
app.use(cors({
    origin: CORS_ORIGIN,
    credentials: true
}));

// Request logging
app.use(requestLogger);

// Response time tracking
app.use(responseTime());

// Body parsing
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.text());
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Rate limiting
app.use('/api', apiLimiter);

// Root endpoint
app.get('/', (req, res) => {
    return res.json({
        success: true,
        message: 'Shopcart E-Commerce API',
        version: '1.0.0',
        status: 'running',
        endpoints: {
            health: '/health',
            ready: '/ready',
            ping: '/ping',
            api: {
                v1: '/api/v1',
                v2: '/api/v2'
            }
        },
        documentation: 'See README.md for API documentation'
    });
});

// Health check endpoints (no rate limiting)
app.get('/health', healthCheck);
app.get('/ready', readinessCheck);

// API routes
app.use('/api', ApiRouter);

// Legacy ping endpoint
app.get('/ping', (req, res) => {
    return res.json({
        message: 'pong....'
    });
});

// Global error handler (must be last)
app.use(errorHandler);

// Server instance
let server;

// Graceful shutdown handler
function gracefulShutdown(signal) {
    logger.info(`${signal} received, starting graceful shutdown`);
    
    server.close(() => {
        logger.info('HTTP server closed');
        
        db.close()
            .then(() => {
                logger.info('Database connection closed');
                process.exit(0);
            })
            .catch(err => {
                logger.error('Error closing database connection', { error: err.message });
                process.exit(1);
            });
    });

    // Force shutdown after 30 seconds
    setTimeout(() => {
        logger.error('Forced shutdown after timeout');
        process.exit(1);
    }, 30000);
}

// Start server
async function startServer() {
    try {
        // Sync database
        if (NODE_ENV === 'development') {
            if (DB_FORCE) {
                logger.warn('DB_FORCE is enabled - dropping all tables');
                await db.sync({ force: true });
            } else if (DB_ALTER) {
                logger.warn('DB_ALTER is enabled - altering tables');
                await db.sync({ alter: true });
            } else {
                await db.sync();
            }
        } else if (NODE_ENV === 'production') {
            logger.info('Syncing database in order');
            await syncDbInOrder();
        }

        logger.info('Database synchronized successfully');

        // Start listening
        server = app.listen(PORT, () => {
            logger.info(`Server started on port ${PORT} in ${NODE_ENV} mode`);
        });

        // Register shutdown handlers
        process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
        process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    } catch (error) {
        logger.error('Failed to start server', { error: error.message, stack: error.stack });
        process.exit(1);
    }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection', { reason, promise });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception', { error: error.message, stack: error.stack });
    process.exit(1);
});

startServer();

module.exports = app;
