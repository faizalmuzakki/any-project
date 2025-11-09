import { Hono } from 'hono';
import type { Env } from '../types';
import { createDB } from '../db';
import { ExpenseService } from '../services/expense-service';
import {
  parseExpenseMessage,
  validateExpense,
  formatExpenseResponse,
} from '../services/expense-parser';

const webhook = new Hono<{ Bindings: Env }>();

// POST /webhook/whatsapp - Handle WhatsApp messages
webhook.post('/whatsapp', async (c) => {
  try {
    const body = await c.req.json();

    // Parse WhatsApp webhook payload
    // This structure varies by provider (Twilio, 360dialog, etc.)
    // Adjust based on your WhatsApp API provider
    const message = extractMessage(body);

    if (!message) {
      return c.json({ success: false, error: 'No message found' }, 400);
    }

    // Parse expense from message
    const parsed = parseExpenseMessage(message.text);

    if (!parsed) {
      return c.json({
        success: false,
        reply: '❌ Invalid format. Use: [amount] [category] [description]\nExample: 50000 lunch nasi goreng',
      });
    }

    // Validate expense
    const validation = validateExpense(parsed);
    if (!validation.valid) {
      return c.json({
        success: false,
        reply: `❌ ${validation.error}`,
      });
    }

    // Save to database
    const db = createDB(c.env.DB);
    const service = new ExpenseService(db);

    const expense = await service.create({
      amount: parsed.amount,
      category: parsed.category,
      description: parsed.description,
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    });

    // Format success response
    const reply = formatExpenseResponse(parsed);

    return c.json({
      success: true,
      reply,
      expense,
    });
  } catch (error) {
    console.error('WhatsApp webhook error:', error);
    return c.json(
      {
        success: false,
        reply: '❌ Error processing your expense. Please try again.',
      },
      500
    );
  }
});

// Helper to extract message from different webhook formats
function extractMessage(body: any): { from: string; text: string } | null {
  // Twilio format
  if (body.From && body.Body) {
    return {
      from: body.From,
      text: body.Body,
    };
  }

  // 360dialog / WhatsApp Business API format
  if (body.messages && body.messages[0]) {
    const msg = body.messages[0];
    return {
      from: msg.from,
      text: msg.text?.body || '',
    };
  }

  // Generic format
  if (body.message) {
    return {
      from: body.from || 'unknown',
      text: body.message.text || body.message,
    };
  }

  return null;
}

// GET /webhook/whatsapp - Webhook verification (for some providers)
webhook.get('/whatsapp', async (c) => {
  // Some providers require GET endpoint verification
  const mode = c.req.query('hub.mode');
  const token = c.req.query('hub.verify_token');
  const challenge = c.req.query('hub.challenge');

  if (mode === 'subscribe' && token === c.env.WHATSAPP_API_KEY) {
    return c.text(challenge || 'OK');
  }

  return c.text('Webhook endpoint is active', 200);
});

export default webhook;
