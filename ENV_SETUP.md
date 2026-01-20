# Environment Setup

## Environment Files

Create the following environment files in the root directory:

### `.env.dev` (Development)
```env
# Development Environment Configuration
API_BASE_URL=http://localhost:3000/api
API_SECRET=dev-api-secret-key

# App Configuration
APP_NAME=QR Menu (Dev)
APP_URL=http://localhost:3000

# Environment
NODE_ENV=development
```

### `.env.prod` (Production)
```env
# Production Environment Configuration
API_BASE_URL=https://api.yourdomain.com/api
API_SECRET=your-production-api-secret-key

# App Configuration
APP_NAME=QR Menu
APP_URL=https://yourdomain.com

# Environment
NODE_ENV=production
```

## Usage

- **Development**: `npm run dev` - Uses `.env.dev`
- **Production**: `npm run prod` - Uses `.env.prod`
- **Build Dev**: `npm run build:dev` - Build with dev environment
- **Build Prod**: `npm run build:prod` - Build with prod environment

## Installation

Make sure to install the required dependencies:
```bash
npm install
```

The following packages are used for environment management:
- `cross-env` - Cross-platform environment variable setting
- `dotenv-cli` - Load environment variables from .env files

