import type { ParsedExpense } from '../types';

/**
 * Parse expense message in format: "50000 lunch nasi goreng"
 * Format: [amount] [category] [description]
 */
export function parseExpenseMessage(message: string): ParsedExpense | null {
  const trimmed = message.trim();

  // Match pattern: number followed by text
  const match = trimmed.match(/^(\d+(?:\.\d+)?)\s+(\w+)(?:\s+(.+))?$/);

  if (!match) {
    return null;
  }

  const [, amountStr, category, description = ''] = match;

  return {
    amount: parseFloat(amountStr),
    category: category.toLowerCase(),
    description: description.trim(),
  };
}

/**
 * Validate parsed expense
 */
export function validateExpense(expense: ParsedExpense): { valid: boolean; error?: string } {
  if (expense.amount <= 0) {
    return { valid: false, error: 'Amount must be greater than 0' };
  }

  if (!expense.category || expense.category.length < 2) {
    return { valid: false, error: 'Category must be at least 2 characters' };
  }

  return { valid: true };
}

/**
 * Format expense for WhatsApp response
 */
export function formatExpenseResponse(expense: ParsedExpense): string {
  const formattedAmount = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(expense.amount);

  return `✅ Logged expense:\n${formattedAmount} - ${expense.category}${
    expense.description ? `\n"${expense.description}"` : ''
  }`;
}
