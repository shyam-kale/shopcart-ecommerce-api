const Sequelize = require('sequelize');
const logger = require('./logger');

const { DB_NAME, DB_USER, DB_PASS, DB_URL, NODE_ENV } = require('./server_config');

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    host: DB_URL,
    dialect: 'mysql',
    logging: NODE_ENV === 'development' ? (msg) => logger.debug(msg) : false,
    pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    retry: {
        max: 3
    }
});

// Test database connection
sequelize.authenticate()
    .then(() => {
        logger.info('Database connection established successfully');
    })
    .catch(err => {
        logger.error('Unable to connect to database:', { error: err.message });
    });

module.exports = sequelize;