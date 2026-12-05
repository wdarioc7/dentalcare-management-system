# Despliegue objetivo AWS

## Topología recomendada
- Frontend: build Angular publicado en bucket S3 privado con CloudFront + Origin Access Control.
- API: imagen Docker en ECR, servicio ECS Fargate detrás de Application Load Balancer HTTPS.
- Datos: RDS PostgreSQL en subredes privadas; nunca exponer 5432 a Internet.
- Secretos: Secrets Manager (DATABASE_URL/JWT_SECRET); KMS encryption.
- Archivos clínicos: S3 privado, SSE-KMS, URLs firmadas de corta duración, antivirus y políticas de retención.
- Observabilidad: CloudWatch Logs/alarms; backups automáticos RDS y prueba periódica de restore.
- CI/CD: GitHub Actions con OIDC hacia AWS (sin access keys de larga duración).

## Variables necesarias en ECS
`DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN=8h`, `PORT=3000`, `CORS_ORIGIN=https://<dominio>`.

## Secuencia manual inicial
1. Crear VPC en al menos 2 AZ; ALB en subredes públicas, ECS y RDS en privadas.
2. Crear RDS PostgreSQL, DB subnet group y SG que permita 5432 solo desde SG de ECS.
3. Crear ECR `dentalcare-api`; construir y publicar imagen backend.
4. Crear ECS cluster, task execution role, task role mínimo, task definition y service Fargate con health check `/api/health`.
5. Crear ALB HTTPS con ACM y target group tipo `ip`, puerto 3000.
6. Publicar `frontend/dist/dentalcare/browser` en S3 y distribuir por CloudFront.
7. Configurar secrets, CORS, DNS, WAF, backups, alarmas y logging.

**No ejecutar en producción sin hardening.** El Dockerfile ejecuta migraciones al inicio como comodidad de MVP; para producción mover `prisma migrate deploy` a una tarea ECS de release única, no a cada réplica.
