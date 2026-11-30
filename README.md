# Monorepo

## Structure
```text
new-op/
├── backend/          # API NestJS (Prisma)
├── frontend/         # Web App Next.js
├── bun.lock
└── package.json
```

## Prérequis
- Node.js (recommandé : Node 20+)
- Bun 1.4.4 (gestionnaire de paquets du monorepo)
- Docker (optionnel, recommandé pour lancer PostgreSQL en local)

## Configuration (.env)

### Frontend
Copier le fichier d’exemple puis adapter les valeurs :
```bash
cp frontend/.env.example frontend/.env.local
```

Variables importantes (voir [frontend/.env.example](file:///C:/Users/hp/Desktop/project/new-op/new-op/frontend/.env.example)) :
- `NEXT_PUBLIC_API_URL` (ex: `http://127.0.0.1:4000/api`)
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` (doit correspondre à `VAPID_PUBLIC_KEY` côté backend si Web Push activé)

### Backend
Créer un fichier `backend/.env` (ou `backend/.env.local`) avec au minimum :
- `DATABASE_URL` (obligatoire, sinon le backend refuse de démarrer)
- `FRONTEND_URL` (ex: `http://localhost:3000`)
- Auth JWT
  - `JWT_ACCESS_SECRET` (ou `JWT_SECRET`) et `JWT_REFRESH_SECRET`
  - `JWT_ACCESS_EXPIRATION` (optionnel) et `JWT_REFRESH_EXPIRATION` (optionnel)

Variables optionnelles (selon les fonctionnalités activées) :
- Web Push : `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_EMAIL`
- Email : `BREVO_API_KEY` ou `SMTP_PASSWORD` (+ `BREVO_SENDER_EMAIL` / `SMTP_FROM` / `MAIL_FROM`)
- WhatsApp : `WHATSAPP_API_URL`, `WHATSAPP_API_TOKEN`
- Modération : `SIGHTENGINE_API_USER`, `SIGHTENGINE_API_SECRET`
- Debug : `EXPOSE_ERROR_DEBUG=true` (uniquement en environnement non prod)

## Base de données (PostgreSQL)

### Option Docker (recommandé en local)
Dans le dossier `backend/` :
```bash
docker compose up -d
```

### Prisma (migrations + seed)
Après avoir défini `DATABASE_URL` :
```bash
bun run --filter backend prisma:generate
bun run --filter backend prisma:migrate:dev
bun run --filter backend prisma:seed
```

## Quick Start

### Install dependencies
```bash
bun install
```

### Development

Run all services in parallel:
```bash
bun dev
```

Or run individually:
```bash
bun run --filter backend dev    # Start NestJS server
bun run --filter frontend dev   # Start Next.js dev server
```

### Build

Build all packages:
```bash
bun run build
```

Or specific packages:
```bash
bun run --filter backend build    # Build NestJS
bun run --filter frontend build   # Build Next.js
```

### Testing

```bash
bun run --filter backend test
bun run --filter frontend test
```

### Linting & Formatting

```bash
bun run lint
```

### URLs locales (par défaut)
- Frontend : http://localhost:3000
- Backend : http://localhost:4000/api

## Dépannage
- En cas d’installation incohérente : supprimer `node_modules`, puis relancer `bun install`
- Backend ne démarre pas et affiche “DATABASE_URL est absente” : vérifier `backend/.env` et la valeur `DATABASE_URL`

## Scripts Documentation

| Script | Description |
|--------|-------------|
| `bun dev` | Run all services in development mode |
| `bun run build` | Build all packages |
| `bun run --filter backend test` | Run backend tests |
| `bun run --filter frontend test` | Run frontend tests |
| `bun run lint` | Lint all packages |
| `bun run --filter backend dev` | Start only backend development server |
| `bun run --filter frontend dev` | Start only frontend development server |

## Key Directories

- **backend/src** - NestJS application source code
- **frontend/src** - Next.js application source code
- **backend/prisma** - Database schema and migrations
- **frontend/prisma** - Frontend Prisma schema (if needed)

## Technologies

- **Backend**: NestJS, Prisma, PostgreSQL
- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Package Manager**: Bun
