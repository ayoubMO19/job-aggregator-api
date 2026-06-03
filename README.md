# AI Hub API

> REST API that aggregates and normalizes AI model data from multiple providers, with automatic synchronization, Redis caching, and JWT authentication.

🔗 **Live API:** https://aihub.ayoubmorghi.com/api/docs

![CI](https://github.com/ayoubMO19/ai-hub/actions/workflows/ci.yml/badge.svg)
![Deploy](https://github.com/ayoubMO19/ai-hub/actions/workflows/deploy.yml/badge.svg)

## Features

- 🔄 **Auto-sync** from OpenRouter every 6 hours via cron jobs
- ⚡ **Redis caching** with TTL-based invalidation (1ms vs 30ms response times)
- 🔐 **JWT authentication** with access + refresh token rotation
- 📊 **Dynamic rankings** - cheapest, fastest, largest context, open-source, multimodal
- 🛡️ **Rate limiting** - 100 requests/60s per IP
- 📖 **Swagger/OpenAPI** documentation

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 20 |
| Framework | NestJS 11 + TypeScript |
| Database | PostgreSQL 15 (AWS RDS) |
| Cache | Redis 7 (ioredis) |
| ORM | Prisma 5 |
| Auth | JWT (access 15min + refresh 7d) |
| Docs | Swagger / OpenAPI |
| Infra | AWS EC2 + RDS, Docker, Nginx, HTTPS |
| CI/CD | GitHub Actions |

## Architecture

```
Internet
    ↓
Nginx (HTTPS/443) - reverse proxy + SSL termination
    ↓
NestJS (port 3000)
    ├── ThrottlerGuard - rate limiting
    ├── ValidationPipe - DTO validation
    ├── JwtAuthGuard - authentication
    └── LoggingInterceptor - request logging
         ↓              ↓
      Redis           PostgreSQL
    (cache)          (source of truth)
         ↑
    OpenRouter API (sync every 6h)
```

## API Endpoints

### Public
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/v1/models | List models with filters and pagination |
| GET | /api/v1/models/:slug | Model detail |
| GET | /api/v1/rankings/cheapest | Top 10 cheapest models |
| GET | /api/v1/rankings/largest-context | Top 10 largest context window |
| GET | /api/v1/rankings/fastest | Top 10 fastest models |
| GET | /api/v1/rankings/open-source | Top 10 open-source models |
| GET | /api/v1/rankings/multimodal | Top 10 multimodal models |
| GET | /api/v1/providers | List all providers |
| GET | /api/v1/providers/:slug | Provider detail with models |

### Authenticated (JWT)
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/auth/register | Register |
| POST | /api/v1/auth/login | Login |
| POST | /api/v1/auth/refresh | Refresh access token |
| POST | /api/v1/auth/logout | Logout |
| GET | /api/v1/watchlist | Get my saved models |
| POST | /api/v1/watchlist/:modelId | Add to watchlist |
| DELETE | /api/v1/watchlist/:modelId | Remove from watchlist |

## Local Development

### Prerequisites
- Node.js 20+
- pnpm
- Docker

### Setup

```bash
# Clone the repo
git clone https://github.com/ayoubMO19/ai-hub.git
cd ai-hub

# Install dependencies
pnpm install

# Start PostgreSQL and Redis
docker compose up -d

# Copy environment variables
cp .env.example .env
# Edit .env with your values

# Generate Prisma client and run migrations
pnpm prisma generate
pnpm prisma migrate dev

# Start development server
pnpm start:dev
```

The API will be available at `http://localhost:3000/api/v1`
Swagger docs at `http://localhost:3000/api/docs`

### Environment Variables

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://admin:admin_password@localhost:5432/ai_hub_db
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your_jwt_secret_min_32_chars
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your_refresh_secret_min_32_chars
JWT_REFRESH_EXPIRES_IN=7d
OPENROUTER_API_KEY=your_openrouter_api_key
```

## Infrastructure

```
AWS EC2 t3.micro (eu-west-1)
├── Docker containers
│   ├── NestJS backend (port 3000)
│   └── Redis 7
├── Nginx (reverse proxy + SSL)
└── Let's Encrypt (HTTPS)

AWS RDS PostgreSQL t3.micro
└── Managed database with automated backups

GitHub Actions
├── CI: install → generate → build (on every PR)
└── CD: SSH deploy to EC2 (on merge to main)
```

## Key Technical Decisions

**Why NestJS over Express?** Modular architecture with dependency injection makes the codebase predictable and scalable. Any developer familiar with NestJS knows exactly where to find routes, logic, and validation.

**Why Prisma over TypeORM?** 100% type-safe queries - errors caught at compile time, not runtime. The generated client makes invalid queries impossible.

**Why Redis for caching?** Rankings are computed from 300+ models with complex queries. Redis reduces response time from ~30ms to ~1ms for cached endpoints. Cache is invalidated automatically after each sync.

**Why access + refresh tokens?** Short-lived access tokens (15min) minimize exposure if leaked. Refresh tokens (7 days) stored in DB can be individually revoked without affecting other sessions.

## Author

**Ayoub Morghi** - [ayoubmorghi.com](https://ayoubmorghi.com) · [LinkedIn](https://linkedin.com/in/TU_LINKEDIN) · [GitHub](https://github.com/ayoubMO19)