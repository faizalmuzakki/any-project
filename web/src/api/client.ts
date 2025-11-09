import type { Expense, NewExpense, ExpenseStats, ApiResponse } from '@/types/expense';

const API_URL = import.meta.env.VITE_API_URL || '/api';

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  const result: ApiResponse<T> = await response.json();

  if (!result.success || !result.data) {
    throw new Error(result.error || 'Unknown error');
  }

  return result.data;
}

export const expenseAPI = {
  getAll: (params?: { startDate?: string; endDate?: string; category?: string }) => {
    const query = new URLSearchParams();
    if (params?.startDate) query.set('startDate', params.startDate);
    if (params?.endDate) query.set('endDate', params.endDate);
    if (params?.category) query.set('category', params.category);

    const queryString = query.toString();
    return fetchAPI<Expense[]>(`/expenses${queryString ? `?${queryString}` : ''}`);
  },

  getById: (id: number) => {
    return fetchAPI<Expense>(`/expenses/${id}`);
  },

  create: (expense: NewExpense) => {
    return fetchAPI<Expense>('/expenses', {
      method: 'POST',
      body: JSON.stringify(expense),
    });
  },

  update: (id: number, expense: Partial<NewExpense>) => {
    return fetchAPI<Expense>(`/expenses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(expense),
    });
  },

  delete: (id: number) => {
    return fetchAPI<{ message: string }>(`/expenses/${id}`, {
      method: 'DELETE',
    });
  },

  getStats: (params?: { startDate?: string; endDate?: string }) => {
    const query = new URLSearchParams();
    if (params?.startDate) query.set('startDate', params.startDate);
    if (params?.endDate) query.set('endDate', params.endDate);

    const queryString = query.toString();
    return fetchAPI<ExpenseStats>(`/expenses/stats${queryString ? `?${queryString}` : ''}`);
  },
};
