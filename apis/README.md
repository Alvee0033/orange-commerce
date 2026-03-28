# Orange Commerce API

Enterprise-style NestJS backend scaffolded under `apis/` for the Orange Commerce storefront.

## Quick start

```bash
cd apis
npm install
npm run start:dev
```

Swagger runs at `http://localhost:4000/api/docs`.

## Current architecture

- Global config, validation, response envelope, and exception handling
- In-memory persistence layer with seeded commerce data
- Modular domains for auth, users, catalog, inventory, cart, orders, payments, shipping, promotions, and health
- Ready to swap to PostgreSQL, Redis, queues, and JWT auth adapters without changing controller contracts
