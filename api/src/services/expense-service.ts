import { eq, and, gte, lte, desc } from 'drizzle-orm';
import type { DB } from '../db';
import { expenses } from '../db/schema';
import type { NewExpense } from '../db/schema';

export class ExpenseService {
  constructor(private db: DB) {}

  async getAll(params?: { startDate?: string; endDate?: string; category?: string }) {
    let query = this.db.select().from(expenses);

    // Apply filters if provided
    const conditions = [];
    if (params?.startDate) {
      conditions.push(gte(expenses.date, params.startDate));
    }
    if (params?.endDate) {
      conditions.push(lte(expenses.date, params.endDate));
    }
    if (params?.category) {
      conditions.push(eq(expenses.category, params.category));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    return query.orderBy(desc(expenses.date)).all();
  }

  async getById(id: number) {
    const result = await this.db
      .select()
      .from(expenses)
      .where(eq(expenses.id, id))
      .get();

    return result || null;
  }

  async create(expense: NewExpense) {
    const result = await this.db
      .insert(expenses)
      .values(expense)
      .returning()
      .get();

    return result;
  }

  async update(id: number, expense: Partial<NewExpense>) {
    const result = await this.db
      .update(expenses)
      .set(expense)
      .where(eq(expenses.id, id))
      .returning()
      .get();

    return result || null;
  }

  async delete(id: number) {
    const result = await this.db
      .delete(expenses)
      .where(eq(expenses.id, id))
      .returning()
      .get();

    return result || null;
  }

  async getStats(params?: { startDate?: string; endDate?: string }) {
    const allExpenses = await this.getAll(params);

    const total = allExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const byCategory = allExpenses.reduce((acc, exp) => {
      if (!acc[exp.category]) {
        acc[exp.category] = { count: 0, total: 0 };
      }
      acc[exp.category].count++;
      acc[exp.category].total += exp.amount;
      return acc;
    }, {} as Record<string, { count: number; total: number }>);

    return {
      total,
      count: allExpenses.length,
      byCategory,
    };
  }
}
