# Shopcart E-Commerce Backend API

A scalable, production-ready e-commerce backend built with Node.js, Express, and MySQL.

## Features

- **Scalable Architecture**: 3-layer architecture (Controller → Service → Repository)
- **Security**: Helmet, rate limiting, JWT authentication, bcrypt password hashing
- **Logging**: Structured logging with Winston
- **Health Checks**: `/health` and `/ready` endpoints for monitoring
- **Graceful Shutdown**: Proper cleanup of resources on shutdown
- **Database Pooling**: Optimized MySQL connection pooling
- **Error Handling**: Global error handler with custom error classes
- **Request Validation**: Input validation middleware
- **Docker Support**: Full Docker and Docker Compose setup
- **PM2 Ready**: Cluster mode configuration for production

## Prerequisites

- Node.js >= 18.0.0
- MySQL >= 8.0
- npm >= 9.0.0

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Copy environment file and configure:
```bash
cp .sample-dotenv .env
```

4. Update `.env` with your configuration

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3001 |
| DB_URL | Database host | localhost |
| DB_USER | Database user | root |
| DB_NAME | Database name | shopcart_db |
| DB_PASS | Database password | - |
| JWT_SECRET | JWT signing secret | - |
| JWT_EXPIRY | JWT expiration time | 24h |
| SALT_ROUNDS | Bcrypt salt rounds | 10 |
| NODE_ENV | Environment (development/production/test) | development |
| CORS_ORIGIN | Allowed CORS origin | http://localhost:5174 |

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### With Docker
```bash
docker-compose up -d
```

### With PM2 (Cluster Mode)
```bash
pm2 start ecosystem.config.js
```

## API Endpoints

### Health Checks
- `GET /health` - Full health check with database status
- `GET /ready` - Readiness probe for Kubernetes

### Authentication
- `POST /api/v1/users/signup` - Create new user
- `POST /api/v1/users/signin` - User login

### Products
- `GET /api/v1/products` - List all products
- `GET /api/v1/products/:id` - Get product by ID
- `POST /api/v1/products` - Create product (auth required)

### Categories
- `GET /api/v1/categories` - List all categories
- `POST /api/v1/categories` - Create category (auth required)

### Cart
- `GET /api/v1/carts/:id` - Get cart
- `POST /api/v1/carts/:id/products` - Add product to cart

### Orders
- `POST /api/v1/orders` - Create order
- `GET /api/v1/orders/:id` - Get order details

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test

# Watch mode
npm run test:watch
```

## Improvements Made

### Security
- ✅ Helmet for security headers
- ✅ Rate limiting (100 req/15min general, 5 req/15min auth)
- ✅ Strong password validation (min 8 chars, uppercase, lowercase, number)
- ✅ Configurable CORS origin
- ✅ Secure cookies in production

### Scalability
- ✅ Database connection pooling (max 10 connections)
- ✅ PM2 cluster mode support
- ✅ Docker containerization
- ✅ Graceful shutdown handling
- ✅ Request ID tracking

### Observability
- ✅ Structured logging with Winston
- ✅ Request/response logging
- ✅ Error logging with stack traces
- ✅ Health check endpoints
- ✅ Response time tracking

### Code Quality
- ✅ Global error handler
- ✅ Environment variable validation
- ✅ Request validation middleware
- ✅ Proper error classes
- ✅ Better configuration management

### DevOps
- ✅ Docker and Docker Compose
- ✅ PM2 ecosystem config
- ✅ Improved CI/CD workflow
- ✅ Health checks for containers

## Project Structure

```
src/
├── config/           # Configuration files
│   ├── db_config.js
│   ├── server_config.js
│   ├── logger.js
│   └── env_validator.js
├── controllers/      # Request handlers
├── services/         # Business logic
├── repositories/     # Data access layer
├── models/          # Database models
├── middlewares/     # Express middlewares
│   ├── auth_middlewares.js
│   ├── error_handler.js
│   ├── rate_limiter.js
│   ├── request_logger.js
│   └── request_validator.js
├── routes/          # API routes
├── errors/          # Custom error classes
├── utils/           # Utility functions
└── index.js         # Application entry point
```

## Monitoring

### Logs
Logs are stored in the `logs/` directory:
- `error.log` - Error level logs
- `combined.log` - All logs

### Health Checks
```bash
# Check application health
curl http://localhost:3001/health

# Check readiness
curl http://localhost:3001/ready
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Configure proper database credentials
4. Set up reverse proxy (nginx)
5. Enable HTTPS
6. Configure monitoring (PM2, Docker health checks)
7. Set up log rotation
8. Configure database backups

## License

ISC
