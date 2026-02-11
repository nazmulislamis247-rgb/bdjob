# REST API Design (`/api/v1`)

## Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/verify-email`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`
- `POST /auth/refresh`
- `POST /auth/logout`

## User Dashboard
- `GET /dashboard/summary`
- `GET /dashboard/investments`
- `GET /dashboard/transactions`

## Investment Packages
- `GET /packages`
- `POST /investments/subscribe`
- `GET /investments/me`

## Deposits
- `POST /deposits` (manual/auto)
- `POST /deposits/:id/proof`
- `GET /deposits/me`

## Withdrawals
- `POST /withdrawals`
- `GET /withdrawals/me`
- `GET /withdrawals/:id`

## Daily Engagement
- `POST /check-in`
- `POST /spin`
- `GET /spin/history`
- `GET /tasks`
- `POST /tasks/:taskId/complete`

## Referrals
- `GET /referrals/link`
- `GET /referrals/stats`

## Admin
- `POST /admin/login`
- `GET /admin/users`
- `PATCH /admin/users/:id/status`
- `PATCH /admin/deposits/:id/approve`
- `PATCH /admin/withdrawals/:id/approve`
- `POST /admin/packages`
- `PATCH /admin/packages/:id`
- `GET /admin/stats`

## Standard Response Envelope
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {},
  "meta": {}
}
```
