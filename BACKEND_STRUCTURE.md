# Assure Code Backend Structure

This document maps all 56 backend files from your attachments to the proper directory structure for deployment to Railway.

## Directory Structure

```
backend/
├── src/
│   ├── types/
│   │   └── index.ts                    # Shared TypeScript types
│   ├── services/
│   │   ├── scanner.service.ts          # OpenAI compliance scanner
│   │   ├── draft-engine.service.ts     # Gemini spec generator
│   │   ├── vector-store.service.ts     # pgvector RAG retrieval
│   │   ├── embeddings.service.ts       # OpenAI embedding generation
│   │   ├── ingestion.service.ts        # Regulation ingestion pipeline
│   │   ├── compliance-orchestrator.ts  # Main workflow coordinator
│   │   ├── spec-patcher.service.ts     # Regulation update handler
│   │   ├── diff-engine.service.ts      # Git diff generator
│   │   ├── impact-analyzer.service.ts  # Change impact analyzer
│   │   ├── spec-generator.service.ts   # Spec regeneration
│   │   └── github.service.ts           # GitHub PR automation
│   ├── auth/
│   │   ├── auth.service.ts             # Token exchange & verification
│   │   ├── auth.controller.ts          # Auth endpoints
│   │   ├── jwt.strategy.ts             # Passport JWT strategy
│   │   ├── jwt-auth.guard.ts           # Auth guard
│   │   └── auth.module.ts              # Auth module
│   ├── compliance/
│   │   ├── compliance.service.ts       # Job submission & status
│   │   ├── compliance.controller.ts    # API endpoints
│   │   └── compliance.module.ts        # Compliance module
│   ├── workspaces/
│   │   ├── workspaces.service.ts       # Workspace management
│   │   ├── workspaces.controller.ts    # Workspace endpoints
│   │   └── workspaces.module.ts        # Workspace module
│   ├── billing/
│   │   ├── billing.service.ts          # Stripe integration
│   │   ├── billing.controller.ts       # Billing endpoints
│   │   └── billing.module.ts           # Billing module
│   ├── queue/
│   │   ├── queue.module.ts             # Bull queue configuration
│   │   └── compliance.worker.ts        # Job processor
│   ├── kafka/
│   │   ├── kafka-client.ts             # Kafka connection
│   │   ├── regulation.consumer.ts      # Regulation event consumer
│   │   └── github-pr.consumer.ts       # GitHub webhook consumer
│   ├── common/
│   │   ├── supabase.service.ts         # Supabase client
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts
│   │   │   └── public.decorator.ts
│   │   ├── filters/
│   │   │   └── global-exception.filter.ts
│   │   └── utils/
│   │       └── bootstrap.ts            # Graceful shutdown handler
│   ├── app.module.ts                   # Root module
│   └── main.ts                         # Application entry point
├── migrations/
│   ├── 001_pgvector.sql                # pgvector extension
│   ├── 002_gateway_tables.sql          # Core tables
│   └── 003_specs.sql                   # Spec storage tables
├── package.json
├── tsconfig.json
├── nest-cli.json
├── .env.example
└── README.md
```

## File Status

### ✅ Created (2 files)
- `src/types/index.ts`
- `src/services/scanner.service.ts`

### 📋 From Attachments (Need to be created - 54 files)

**Core Services (11 files)**
- draft-engine-ASC-2,-RAJ7k.txt → src/services/draft-engine.service.ts
- vector-store-asc2-s7T6X.txt → src/services/vector-store.service.ts
- embeddings-asc-2-ENZAV.txt → src/services/embeddings.service.ts
- ingestion-asc-2-SdOil.txt → src/services/ingestion.service.ts
- compliance-orchestrator-asc2-Q2dDy.txt → src/services/compliance-orchestrator.ts
- specpatcher.ts-FXyvg.txt → src/services/spec-patcher.service.ts
- diff-engine.ts-QZETL.txt → src/services/diff-engine.service.ts
- impact-analyzer.ts-wJJkT.txt → src/services/impact-analyzer.service.ts
- spec-generator.ts-wjkgQ.txt → src/services/spec-generator.service.ts
- GitHub-service.ts-JWOsH.txt → src/services/github.service.ts
- index-asc2-Y0Xny.txt → src/services/index.ts

**Auth Module (5 files)**
- asc2-auth-service.ts-QAiX3.txt → src/auth/auth.service.ts
- asc-2-auth-controlee.ts-No9kE.txt → src/auth/auth.controller.ts
- asc-2-jwt-strategy.ts-GrwPk.txt → src/auth/jwt.strategy.ts
- ASC-2-jwt-auth.guard.ts-VN9Lx.txt → src/auth/jwt-auth.guard.ts
- (need auth.module.ts - create from context)

**Compliance Module (3 files)**
- asc-2-compliance-services.ts-WqAms.txt → src/compliance/compliance.service.ts
- asc-2-compliance-controller.ts-HfgAX.txt → src/compliance/compliance.controller.ts
- (need compliance.module.ts - create from context)

**Workspaces Module (3 files)**
- asc-workspace-service.ts-JxPNi.txt → src/workspaces/workspaces.service.ts
- asc.-workspaces-controller.ts-vnjUQ.txt → src/workspaces/workspaces.controller.ts
- (need workspaces.module.ts - create from context)

**Billing Module (3 files)**
- asc2-billing-service.ts-Niyh7.txt → src/billing/billing.service.ts
- asc2-billing-controller.ts-eLvFZ.txt → src/billing/billing.controller.ts
- (need billing.module.ts - create from context)

**Queue (2 files)**
- (need queue.module.ts - create from context)
- asc-2-compliance-worker.ts-D017Q.txt → src/queue/compliance.worker.ts

**Kafka (3 files)**
- kafka-client.ts-SiUy2.txt → src/kafka/kafka-client.ts
- reg-consumer.ts-twmH4.txt → src/kafka/regulation.consumer.ts
- GitHubpr-consumer.ts-QS30U.txt → src/kafka/github-pr.consumer.ts

**Common (5 files)**
- (need supabase.service.ts - create from Supabase integration)
- ASC-2-current-user-decorator.ts-iKZio.txt → src/common/decorators/current-user.decorator.ts
- (need public.decorator.ts - simple decorator)
- asc-2-global-exception-filter.ts-OIxxC.txt → src/common/filters/global-exception.filter.ts
- bootstrap.ts-IR32O.txt → src/common/utils/bootstrap.ts

**Root Files (2 files)**
- asc2-app-module.ts-wST2F.txt → src/app.module.ts
- asc2-main.ts,-0JiDZ.txt → src/main.ts

**Migrations (3 files)**
- pgvector.sql-asc2-8YYe3.txt → migrations/001_pgvector.sql
- asc2-002_gateway_tables_sql-tu2UF.txt → migrations/002_gateway_tables.sql
- 003specs.sql-q3rOk.txt → migrations/003_specs.sql

**Configuration (4 files)**
- asc2-pckg.json-vycjS.txt → package.json (need to adapt for backend)
- tsconfig.json--zvdEc.txt → tsconfig.json
- (need nest-cli.json)
- (need .env.example)

**Documentation (5 files)**
- readme-asc2-EFeD1.txt → README.md (main)
- readme-API-asc2-4Ocg4.txt → API.md
- readme2-R2FR9.txt → ARCHITECTURE.md
- asc.sys-readme-jzIkQ.txt → SYSTEM.md
- types.ts-Nw0Y4.txt → TYPES.md (if different from main types)

## Next Steps

To complete the backend setup:

1. **Create a script to generate all files** - I can create all 54 remaining files systematically
2. **Set up Railway project** with PostgreSQL + Redis
3. **Configure environment variables** in Railway
4. **Deploy and test** the backend API
5. **Update frontend .env** with the Railway backend URL

Would you like me to:
A) Create ALL 54 backend files now (will take multiple responses)
B) Create just the critical 20 files needed for deployment
C) Create a deployment-ready package.json and Railway config first
