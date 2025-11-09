export interface Expense {
  id: number;
  amount: number;
  category: string;
  description?: string;
  date: string;
  created_at?: string;
}

export interface NewExpense {
  amount: number;
  category: string;
  description?: string;
  date: string;
}

export interface ExpenseStats {
  total: number;
  count: number;
  byCategory: Record<string, { count: number; total: number }>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
