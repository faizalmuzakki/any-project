import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { Env } from './types';
import expenses from './routes/expenses';
import webhook from './routes/webhook';

const app = new Hono<{ Bindings: Env }>();

// CORS middleware - adjust origins for production
app.use('/*', cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'], // Add your Pages domain in production
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Health check
app.get('/', (c) => {
  return c.json({
    name: 'Expense Tracker API',
    version: '1.0.0',
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

// Mount routes
app.route('/api/expenses', expenses);
app.route('/webhook', webhook);

// 404 handler
app.notFound((c) => {
  return c.json({ success: false, error: 'Not found' }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error('Server error:', err);
  return c.json(
    {
      success: false,
      error: c.env.ENVIRONMENT === 'production' ? 'Internal server error' : err.message,
    },
    500
  );
});

export default app;
