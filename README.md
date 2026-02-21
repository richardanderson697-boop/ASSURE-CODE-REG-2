# Assure Code Backend API

NestJS backend for compliance automation platform.

## Railway Deployment

### Prerequisites
1. Railway account
2. PostgreSQL database (add from Railway marketplace)
3. Redis instance (add from Railway marketplace)

### Environment Variables Required

```
# Database
DATABASE_URL=postgresql://user:pass@host:5432/dbname

# Redis
REDIS_URL=redis://host:6379

# Auth
JWT_SECRET=your-secret-key-here
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_KEY=your-supabase-service-key

# AI Services
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
GEMINI_API_KEY=AI...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Optional
NODE_ENV=production
PORT=3001
```

### Deploy Steps

1. **Create New Project in Railway**
   - Import from GitHub repo
   - Railway will auto-detect NestJS

2. **Add PostgreSQL**
   - Go to project
   - Click "New" → "Database" → "PostgreSQL"
   - Copy DATABASE_URL to variables

3. **Add Redis**
   - Click "New" → "Database" → "Redis"
   - Copy REDIS_URL to variables

4. **Set Environment Variables**
   - Click on your service
   - Go to "Variables" tab
   - Add all required env vars listed above

5. **Deploy**
   - Railway auto-deploys on push
   - Check logs for any issues
   - Get your public URL from Railway dashboard

### Local Development

```bash
# Install dependencies
npm install

# Copy env file
cp .env.example .env

# Fill in your env vars in .env

# Run migrations (if using TypeORM)
npm run typeorm migration:run

# Start dev server
npm run start:dev
```

Server runs at `http://localhost:3001`

### API Documentation

Once deployed, visit `/api/docs` for Swagger documentation.

### Project Structure

```
src/
├── auth/              # Authentication (JWT, Supabase)
├── billing/           # Stripe billing
├── compliance/        # Core compliance logic
├── workspaces/        # Multi-tenant workspaces
├── services/          # Business logic services
│   ├── scanner.service.ts
│   ├── draft-engine.service.ts
│   ├── embeddings.service.ts
│   ├── ingestion.service.ts
│   ├── vector-store.service.ts
│   └── compliance-orchestrator.service.ts
├── queue/             # Background job processing
├── common/            # Shared utilities
│   ├── decorators/
│   ├── filters/
│   └── guards/
├── types/             # TypeScript types
├── app.module.ts      # Root module
└── main.ts            # Application entry
```

## Troubleshooting

### Build Fails
- Check Node version (should be 18+)
- Ensure all dependencies in package.json
- Check Railway build logs

### Can't Connect to Database
- Verify DATABASE_URL is set
- Check PostgreSQL service is running
- Ensure database exists

### Redis Connection Issues
- Verify REDIS_URL format
- Check Redis service status in Railway

### Port Issues
- Railway automatically assigns PORT env var
- Code uses `process.env.PORT || 3001`

## Support

For issues, check:
1. Railway logs
2. Environment variables
3. Database connectivity
4. Redis connectivity
