# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.


src/
├── auth/           # JWT, register, login, refresh
├── users/          # Profile, preferences
├── products/       # Catalog, variants, stock
├── categories/     # Category tree
├── cart/           # Server-side cart persistence
├── orders/         # Order lifecycle, status
├── wallet/         # Balance, transactions, deposits
├── payments/       # Paystack/Stripe webhooks, intents
├── addresses/      # User address book
├── wishlist/       # Saved items
├── reviews/        # Product reviews
├── currency/       # Exchange rates, display conversion
├── i18n/           # Translations (or use @nestjs/i18n)
└── common/         # Guards, filters, interceptors
