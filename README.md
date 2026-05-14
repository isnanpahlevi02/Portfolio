# dev-portfolio-cms

Fullstack portfolio CMS untuk latihan clean code, maintainable code, reusable component, dan readable project structure.

## Tech Stack

- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, React Icons
- Backend: NestJS, TypeScript
- Database: PostgreSQL dengan Prisma
- DevOps: Docker dan Docker Compose
- Deployment target: frontend ke Vercel, backend ke Railway/Render/VPS

## Port

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`
- Prisma Studio: `http://localhost:5555`

## Struktur Project

```text
dev-portfolio-cms/
├── frontend/
├── backend/
├── docker/
├── docs/
├── docker-compose.yml
├── README.md
└── .gitignore
```

## Run Frontend Manual

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan di `http://localhost:3000`.

## Run Backend Manual

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

Backend berjalan di `http://localhost:3001`.

Gunakan environment berikut saat development lokal:

```env
FRONTEND_URL=http://localhost:3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/dev_portfolio_cms?schema=public
JWT_SECRET=dev-secret
JWT_EXPIRES_IN=1d
```

Pastikan PostgreSQL lokal sudah berjalan. Cara termudah untuk development adalah menjalankan database via Docker Compose dari root project:

```bash
docker compose up -d database
cd backend
npm run db:setup
```

## Run dengan Docker

```bash
docker compose up --build
```

Service yang tersedia:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`
- PostgreSQL: `localhost:5432`

Untuk menjalankan migration di container backend:

```bash
docker compose exec backend npm run prisma:migrate
```

Untuk seed data awal:

```bash
docker compose exec backend npm run prisma:seed
```

Untuk membuka Prisma Studio:

```bash
cd backend
npm run prisma:studio
```

## GitHub Actions

CI berjalan saat `push` ke `main` dan saat `pull_request` ke `main`.

Workflow mengecek:

- Frontend: `npm ci`, `npm run lint`, `npm run build`
- Backend: `npm ci`, Prisma validate/generate, `npm run lint:check`, `npm run test`, `npm run build`
- Docker: `docker compose config`

## Deploy Backend ke VPS

Setup ini menjalankan backend NestJS dan PostgreSQL di VPS menggunakan Docker Compose. Frontend tetap disarankan deploy ke Vercel.

1. Install Docker dan Docker Compose di VPS.
2. Clone repository ke VPS.
3. Buat env production:

```bash
cp .env.vps.example .env
```

4. Edit `.env` dan ganti value berikut:

```env
POSTGRES_PASSWORD=isi-password-kuat
FRONTEND_URL=https://domain-frontend-kamu.com
JWT_SECRET=isi-random-secret-panjang
```

5. Build dan jalankan service:

```bash
docker compose -f docker-compose.prod.yml --env-file .env up -d --build
```

6. Jalankan migration production:

```bash
docker compose -f docker-compose.prod.yml --env-file .env exec backend npm run prisma:migrate:deploy
```

7. Jika ingin isi data awal dari CV:

```bash
docker compose -f docker-compose.prod.yml --env-file .env exec backend npm run prisma:seed:prod
```

8. Cek log backend:

```bash
docker compose -f docker-compose.prod.yml --env-file .env logs -f backend
```

Backend berjalan di port `3001`. Untuk production publik, pasang reverse proxy seperti Nginx/Caddy ke port tersebut dan arahkan domain API ke VPS.
