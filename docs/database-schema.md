# Database Schema Design (PostgreSQL + Prisma)

## Key Entities
- `users`: account, role, verification, referral linkage.
- `wallets`: cash balances, bonus balances, cumulative profits.
- `investment_packages`: package definitions (Basic/Standard/Premium/VIP).
- `investments`: user subscriptions with tracking fields.
- `deposits`: deposit requests with proof and admin status.
- `withdrawals`: withdrawal requests with approval flow.
- `transactions`: immutable ledger entries.
- `daily_check_ins`: daily streak + rewards.
- `spin_rewards`: one spin/day rewards.
- `tasks` + `task_completions`: daily task system.
- `referral_earnings`: L1/L2 commissions.

## Package Examples
- Basic: 100–499 USD, 1.2% daily, 30 days
- Standard: 500–1999 USD, 1.5% daily, 45 days
- Premium: 2000–9999 USD, 1.9% daily, 60 days
- VIP: 10000+ USD, 2.2% daily, 90 days

## Profit Calculation Formula
```txt
daily_profit = invested_amount * daily_profit_percent / 100
total_return = invested_amount + (daily_profit * duration_days)
```

## Daily Checker Logic
```txt
if checked_today: reject
if last_checkin == yesterday: streak += 1
else if last_checkin < yesterday: streak = 1
reward = base_reward + streak_bonus_map[streak]
```

## Free Spin Logic
```txt
if spun_today: reject
reward = weighted_random([0.5, 1, 2, 5, 10])
credit reward to wallet.bonus_balance
```
