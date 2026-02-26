const requiredEnvVars = [
    'PORT',
    'DB_URL',
    'DB_USER',
    'DB_NAME',
    'DB_PASS',
    'JWT_SECRET',
    'SALT_ROUNDS',
    'JWT_EXPIRY',
    'NODE_ENV'
];

function validateEnv() {
    const missing = [];
    
    requiredEnvVars.forEach(varName => {
        if (!process.env[varName]) {
            missing.push(varName);
        }
    });

    if (missing.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missing.join(', ')}\n` +
            `Please check your .env file and ensure all required variables are set.`
        );
    }

    // Validate specific formats
    if (isNaN(process.env.PORT)) {
        throw new Error('PORT must be a number');
    }

    if (isNaN(process.env.SALT_ROUNDS)) {
        throw new Error('SALT_ROUNDS must be a number');
    }

    if (!['development', 'production', 'test'].includes(process.env.NODE_ENV)) {
        throw new Error('NODE_ENV must be one of: development, production, test');
    }

    console.log('✓ Environment variables validated successfully');
}

module.exports = { validateEnv };
