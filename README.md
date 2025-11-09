# Cloudflare Expense Tracker

A full-stack expense tracking application built entirely on Cloudflare's ecosystem.

## Architecture

- **Frontend**: Vue.js on Cloudflare Pages
- **Backend**: Cloudflare Workers with Hono framework
- **Database**: Cloudflare D1 (SQLite)
- **Storage**: Cloudflare R2 (for Excel exports)
- **Integration**: WhatsApp webhook via Twilio/360dialog

## Project Structure

```
.
├── api/                    # Cloudflare Worker
│   ├── src/
│   │   ├── index.ts       # Main worker entry
│   │   ├── routes/        # API routes
│   │   ├── db/            # Database schema & migrations
│   │   └── services/      # Business logic
│   ├── wrangler.toml      # Worker configuration
│   └── package.json
│
├── web/                    # Vue.js frontend
│   ├── src/
│   │   ├── components/
│   │   ├── views/
│   │   └── App.vue
│   ├── package.json
│   └── vite.config.ts
│
└── .github/
    └── workflows/
        └── deploy.yml      # CI/CD pipeline
```

## Getting Started

### Prerequisites

- Node.js 18+
- Cloudflare account
- Wrangler CLI: `npm install -g wrangler`

### Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Login to Cloudflare**
   ```bash
   wrangler login
   ```

3. **Create D1 Database**
   ```bash
   wrangler d1 create expense-tracker-db
   ```
   Copy the database ID to `api/wrangler.toml`

4. **Run migrations**
   ```bash
   cd api
   wrangler d1 migrations apply expense-tracker-db
   ```

5. **Start development**
   ```bash
   # Terminal 1 - API
   cd api
   npm run dev

   # Terminal 2 - Frontend
   cd web
   npm run dev
   ```

### Deployment

**Automated (via GitHub Actions):**
Push to `main` branch triggers automatic deployment.

**Manual:**
```bash
# Deploy Worker
cd api
npm run deploy

# Deploy Pages (connected via Cloudflare dashboard)
cd web
npm run build
```

## WhatsApp Integration

Send expenses via WhatsApp using this format:
```
50000 lunch nasi goreng
```

Format: `[amount] [category] [description]`

### Setup WhatsApp Webhook

1. Set up Twilio/360dialog account
2. Configure webhook URL: `https://your-worker.workers.dev/webhook/whatsapp`
3. Add API credentials to Worker secrets:
   ```bash
   wrangler secret put WHATSAPP_API_KEY
   ```

## API Endpoints

- `GET /api/expenses` - List all expenses
- `POST /api/expenses` - Create expense
- `GET /api/expenses/:id` - Get expense by ID
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/export` - Export to Excel
- `POST /webhook/whatsapp` - WhatsApp webhook

## Environment Variables

### Worker (via wrangler.toml or secrets)
- `WHATSAPP_API_KEY` - Twilio/360dialog API key
- `WHATSAPP_FROM` - WhatsApp sender number

### Frontend (.env)
- `VITE_API_URL` - Worker API URL

## Cost Estimate (Free Tier)

- Workers: 100k requests/day (free)
- D1: 5GB storage, 5M reads/day (free)
- Pages: Unlimited (free)
- R2: 10GB storage (free)
- WhatsApp API: ~$0.005/message (Twilio)

## License

MIT
