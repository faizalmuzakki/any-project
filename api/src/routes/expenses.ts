import { Hono } from 'hono';
import type { Env } from '../types';
import { createDB } from '../db';
import { ExpenseService } from '../services/expense-service';

const expenses = new Hono<{ Bindings: Env }>();

// GET /api/expenses - List expenses with optional filters
expenses.get('/', async (c) => {
  const db = createDB(c.env.DB);
  const service = new ExpenseService(db);

  const startDate = c.req.query('startDate');
  const endDate = c.req.query('endDate');
  const category = c.req.query('category');

  const results = await service.getAll({
    startDate,
    endDate,
    category,
  });

  return c.json({ success: true, data: results });
});

// GET /api/expenses/stats - Get expense statistics
expenses.get('/stats', async (c) => {
  const db = createDB(c.env.DB);
  const service = new ExpenseService(db);

  const startDate = c.req.query('startDate');
  const endDate = c.req.query('endDate');

  const stats = await service.getStats({ startDate, endDate });

  return c.json({ success: true, data: stats });
});

// GET /api/expenses/:id - Get single expense
expenses.get('/:id', async (c) => {
  const id = parseInt(c.req.param('id'));

  if (isNaN(id)) {
    return c.json({ success: false, error: 'Invalid expense ID' }, 400);
  }

  const db = createDB(c.env.DB);
  const service = new ExpenseService(db);

  const expense = await service.getById(id);

  if (!expense) {
    return c.json({ success: false, error: 'Expense not found' }, 404);
  }

  return c.json({ success: true, data: expense });
});

// POST /api/expenses - Create new expense
expenses.post('/', async (c) => {
  const body = await c.req.json();

  // Validate required fields
  if (!body.amount || !body.category || !body.date) {
    return c.json(
      {
        success: false,
        error: 'Missing required fields: amount, category, date',
      },
      400
    );
  }

  const db = createDB(c.env.DB);
  const service = new ExpenseService(db);

  const expense = await service.create({
    amount: parseFloat(body.amount),
    category: body.category.toLowerCase(),
    description: body.description || '',
    date: body.date,
  });

  return c.json({ success: true, data: expense }, 201);
});

// PUT /api/expenses/:id - Update expense
expenses.put('/:id', async (c) => {
  const id = parseInt(c.req.param('id'));

  if (isNaN(id)) {
    return c.json({ success: false, error: 'Invalid expense ID' }, 400);
  }

  const body = await c.req.json();
  const db = createDB(c.env.DB);
  const service = new ExpenseService(db);

  const updateData: any = {};
  if (body.amount !== undefined) updateData.amount = parseFloat(body.amount);
  if (body.category !== undefined) updateData.category = body.category.toLowerCase();
  if (body.description !== undefined) updateData.description = body.description;
  if (body.date !== undefined) updateData.date = body.date;

  const expense = await service.update(id, updateData);

  if (!expense) {
    return c.json({ success: false, error: 'Expense not found' }, 404);
  }

  return c.json({ success: true, data: expense });
});

// DELETE /api/expenses/:id - Delete expense
expenses.delete('/:id', async (c) => {
  const id = parseInt(c.req.param('id'));

  if (isNaN(id)) {
    return c.json({ success: false, error: 'Invalid expense ID' }, 400);
  }

  const db = createDB(c.env.DB);
  const service = new ExpenseService(db);

  const deleted = await service.delete(id);

  if (!deleted) {
    return c.json({ success: false, error: 'Expense not found' }, 404);
  }

  return c.json({ success: true, message: 'Expense deleted' });
});

export default expenses;
