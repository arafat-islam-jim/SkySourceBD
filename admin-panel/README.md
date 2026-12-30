# SkySource Enterprise E-Commerce Admin Panel

Standalone, full-stack, RBAC-protected **E-Commerce Admin Panel ONLY** (zero customer-facing website, zero user dashboard).

## Tech Stack
- **Next.js 15** (App Router + API Route Handlers) + **React 19** + **TypeScript**
- **Prisma ORM 5** + **SQLite** (`prisma/dev.db`) — swap `provider = "postgresql"` for production Postgres
- **Tailwind CSS** with Light & Dark mode
- **Recharts** interactive analytics charts
- **Zod** schema validation on all API endpoints
- **Node `crypto`** (`scryptSync` + `timingSafeEqual`, SHA-256 session tokens, CSRF tokens, RFC 6238 TOTP 2FA)

## Default Seeded Accounts
| Role | Email | Password |
|---|---|---|
| Super Admin (Full Access) | `admin@skysourcebd.com` | `Admin@12345` |
| Manager (RBAC Restricted) | `manager@skysourcebd.com` | `Manager@123` |

## Installation & Running Locally
```bash
cd admin-panel
npm install
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```
Open **[http://localhost:3001](http://localhost:3001)**.

## Database Tables (Normalized Relational Schema)
`admins`, `roles`, `permissions`, `role_permissions`, `staff`, `sessions`, `login_history`, `customers`, `addresses`, `categories`, `brands`, `products`, `product_images`, `product_variants`, `inventory`, `stock_history`, `shipping_zones`, `coupons`, `orders`, `order_items`, `payments`, `transactions`, `returns`, `refunds`, `reviews`, `banners`, `content_blocks`, `campaigns`, `newsletter_subscribers`, `notifications`, `settings`, `activity_logs`.
