# Contoso Orders

Contoso Orders is the ordering service behind Contoso's retail storefront: product search, cart, checkout, invoices and loyalty points.

> **Demo repository.** This is sample code used to demonstrate GitHub Copilot. It contains deliberate bugs, outdated dependencies and security flaws. Do not deploy it.

## Run locally

```bash
npm install
npm test
npm start   # http://localhost:3000
```

## Layout

| Path | Purpose |
|---|---|
| `src/routes/` | Express routes for products, cart, orders and accounts |
| `src/services/` | Pricing and loyalty business rules (pure functions) |
| `test/` | Unit tests (`node:test`) |
