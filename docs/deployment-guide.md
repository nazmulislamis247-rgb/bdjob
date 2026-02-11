# Deployment Guide (Production)

## 1) Infrastructure
- Reverse proxy: Nginx or Cloudflare + WAF
- App containers: `web`, `api`, `worker`
- Data layer: managed PostgreSQL + managed Redis
- Object storage: S3-compatible bucket for payment proofs

## 2) CI/CD
- GitHub Actions pipeline:
  1. Install dependencies
  2. Run lint/test/build
  3. Build Docker images
  4. Run Prisma migration in release step
  5. Deploy to Kubernetes / ECS / Fly / Render

## 3) Security Hardening
- Enforce HTTPS + HSTS
- Rotate JWT secrets and SMTP credentials
- Use secure cookies (HttpOnly, Secure, SameSite)
- Enable DB backups and point-in-time recovery
- Add audit logs for admin actions

## 4) Scaling Strategy
- Horizontal API scaling behind load balancer
- Queue-based async processing for email + payouts
- Read replicas for analytics-heavy dashboards
- Caching package configs and dashboard aggregates in Redis

## 5) Cron/Worker Separation
Run scheduled jobs in dedicated worker service:
- Daily profit distribution
- Daily check-in reset handlers
- Expired investment closer
- Notification dispatch

## 6) Monitoring
- Logs: Loki/ELK
- Metrics: Prometheus + Grafana
- Uptime alerts: BetterStack/PagerDuty
