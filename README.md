# DentalCare — sistema odontológico

MVP funcional para una clínica: autenticación JWT, pacientes, agenda, historia clínica, inventario y dashboard.

## Stack
- Angular 21 (standalone, TypeScript, SCSS)
- NestJS 12 + Prisma ORM 7 + PostgreSQL 16
- Docker Compose para desarrollo
- AWS objetivo: S3 + CloudFront (frontend), ECS Fargate + ALB (API), RDS PostgreSQL privado, Secrets Manager, CloudWatch.

## Requisitos
Node.js 22.12+ (recomendado 22 LTS compatible), npm 10+, Docker Desktop.

## Arranque local
1. `docker compose up -d db`
2. `cd backend && cp .env.example .env && npm install`
3. `npx prisma generate && npx prisma migrate dev --name init && npm run seed && npm run start:dev`
4. En otra terminal: `cd frontend && npm install && npm start`
5. Abrir `http://localhost:4200`.

Alternativa contenedorizada: `docker compose up --build` y abrir `http://localhost:8080`. La imagen de API aplica migraciones al iniciar.

Credenciales DEMO locales: `admin@dentalcare.local` / `DentalDemo#2026`.
Cambiar inmediatamente antes de cualquier despliegue. La semilla contiene datos ficticios.

## API
- `POST /api/auth/login`
- `GET|POST /api/patients`, `GET|PATCH /api/patients/:id`
- `GET|POST /api/appointments`, `PATCH /api/appointments/:id/status`
- `GET|POST /api/clinical-records`
- `GET|POST /api/inventory`, `PATCH /api/inventory/:id/stock`
- `GET /api/dashboard/summary`
- `GET /api/health`

La API valida DTOs, usa bcrypt para contraseñas y JWT para endpoints privados. Roles iniciales: ADMIN, DENTIST, RECEPTIONIST.

## Alcance y límites
Este repositorio es una base MVP de desarrollo, no un dispositivo médico ni un sistema clínico certificado. Antes de usar datos reales se requiere revisión de seguridad, pruebas, auditoría inmutable, control de acceso por paciente, backups/restore, cifrado y gestión de consentimiento, firma y retención documental. En Colombia debe validarse el cumplimiento de Ley 1581 de 2012, Decreto 1377 de 2013 compilado en Decreto 1074 de 2015, Resolución 1995 de 1999 y demás normas vigentes aplicables a historia clínica y datos sensibles. No cargar datos reales hasta completar esa validación.

## Estructura
- `frontend/`: Angular 21
- `backend/`: NestJS + Prisma
- `infra/`: despliegue de referencia AWS y notas
- `.github/workflows/`: CI de build y tests
