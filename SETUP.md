# Setup Guide

This guide will walk you through setting up the Cloudflare Expense Tracker from scratch.

## Prerequisites

- Node.js 18 or higher
- npm or pnpm
- Cloudflare account (free tier works)
- Git

## Step-by-Step Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd cloudflare-expense-tracker

# Install dependencies
npm install
cd api && npm install
cd ../web && npm install
cd ..
```

### 2. Cloudflare Account Setup

1. Create a free account at [cloudflare.com](https://cloudflare.com)
2. Install Wrangler CLI globally:
   ```bash
   npm install -g wrangler
   ```

3. Login to Cloudflare:
   ```bash
   wrangler login
   ```

### 3. Create D1 Database

```bash
cd api
wrangler d1 create expense-tracker-db
```

This will output something like:
```
[[d1_databases]]
binding = "DB"
database_name = "expense-tracker-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

Copy the `database_id` and update it in `api/wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "expense-tracker-db"
database_id = "YOUR_DATABASE_ID_HERE"  # Replace this
```

### 4. Run Database Migrations

```bash
# Still in the api directory
wrangler d1 migrations apply expense-tracker-db
```

This will create the `expenses` table and indexes.

### 5. Set Up Environment Variables

**For API (Worker):**

Create `api/.dev.vars` for local development:
```bash
# api/.dev.vars
WHATSAPP_API_KEY=your_twilio_or_360dialog_key
WHATSAPP_FROM=whatsapp:+1234567890
ENVIRONMENT=development
```

**For Frontend:**

Create `web/.env` for local development:
```bash
# web/.env
VITE_API_URL=http://localhost:8787
```

### 6. Start Development Servers

Open two terminal windows:

**Terminal 1 - API:**
```bash
cd api
npm run dev
# Worker will run on http://localhost:8787
```

**Terminal 2 - Frontend:**
```bash
cd web
npm run dev
# Frontend will run on http://localhost:5173
```

### 7. Test Locally

1. Open http://localhost:5173 in your browser
2. Add a test expense through the UI
3. Verify it appears in the list

## Production Deployment

### 1. Deploy Worker API

```bash
cd api
npm run deploy
```

Note the deployed Worker URL (e.g., `https://expense-tracker-api.your-subdomain.workers.dev`)

### 2. Deploy Frontend to Pages

**Option A: Using Wrangler**
```bash
cd web
npm run build
wrangler pages deploy dist --project-name=expense-tracker
```

**Option B: Using Cloudflare Dashboard**
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Navigate to Pages > Create a project
3. Connect your GitHub repository
4. Set build settings:
   - Build command: `cd web && npm install && npm run build`
   - Build output directory: `web/dist`
   - Environment variable: `VITE_API_URL` = your Worker URL

### 3. Configure Secrets (Production)

```bash
cd api

# Add WhatsApp credentials
wrangler secret put WHATSAPP_API_KEY
wrangler secret put WHATSAPP_FROM
```

### 4. Update CORS

Update `api/src/index.ts` to include your Pages domain:

```typescript
app.use('/*', cors({
  origin: [
    'http://localhost:5173',
    'https://expense-tracker.pages.dev', // Add your Pages domain
  ],
  // ...
}));
```

Then redeploy:
```bash
cd api
npm run deploy
```

## GitHub Actions Setup (Optional)

To enable automatic deployment on push:

1. Get your Cloudflare API Token:
   - Go to https://dash.cloudflare.com/profile/api-tokens
   - Create Token > Edit Cloudflare Workers
   - Include: Account Resources > D1

2. Get your Account ID:
   - Dashboard > Workers & Pages > Overview
   - Copy Account ID from the right sidebar

3. Add secrets to GitHub:
   - Go to your repository > Settings > Secrets and variables > Actions
   - Add these secrets:
     - `CLOUDFLARE_API_TOKEN` - your API token
     - `CLOUDFLARE_ACCOUNT_ID` - your account ID
     - `VITE_API_URL` - your Worker URL

4. Push to main branch to trigger deployment

## WhatsApp Integration Setup

### Using Twilio

1. Sign up at [twilio.com](https://www.twilio.com/try-twilio)
2. Get WhatsApp Sandbox number or request production access
3. Configure webhook URL: `https://your-worker.workers.dev/webhook/whatsapp`
4. Add credentials to Worker secrets:
   ```bash
   wrangler secret put WHATSAPP_API_KEY
   # Paste your Twilio Auth Token
   ```

### Using 360dialog

1. Sign up at [360dialog.com](https://www.360dialog.com)
2. Get API key and configure webhook
3. Update the webhook parsing logic in `api/src/routes/webhook.ts` if needed

### Test WhatsApp Integration

Send a message in this format:
```
50000 lunch nasi goreng
```

You should receive a confirmation message with the logged expense.

## Troubleshooting

### Worker not connecting to D1

- Verify `database_id` in `wrangler.toml` is correct
- Check migrations were applied: `wrangler d1 migrations list expense-tracker-db`

### Frontend can't reach API

- Check CORS settings in `api/src/index.ts`
- Verify `VITE_API_URL` is set correctly
- Check browser console for CORS errors

### WhatsApp webhook not working

- Verify webhook URL is publicly accessible
- Check Worker logs: `wrangler tail`
- Verify the message format parser matches your provider

## Next Steps

- [ ] Customize categories for your needs
- [ ] Add data export feature (Excel/CSV)
- [ ] Set up R2 for file storage
- [ ] Add authentication if needed
- [ ] Create mobile-friendly PWA version
- [ ] Add budget tracking and alerts

## Support

For issues, check:
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Cloudflare D1 Docs](https://developers.cloudflare.com/d1/)
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
