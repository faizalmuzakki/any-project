import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Expense, NewExpense, ExpenseStats } from '@/types/expense';
import { expenseAPI } from '@/api/client';

export const useExpenseStore = defineStore('expense', () => {
  const expenses = ref<Expense[]>([]);
  const stats = ref<ExpenseStats | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Computed
  const totalExpenses = computed(() => {
    return expenses.value.reduce((sum, expense) => sum + expense.amount, 0);
  });

  const expensesByCategory = computed(() => {
    return expenses.value.reduce((acc, expense) => {
      if (!acc[expense.category]) {
        acc[expense.category] = [];
      }
      acc[expense.category].push(expense);
      return acc;
    }, {} as Record<string, Expense[]>);
  });

  // Actions
  async function fetchExpenses(params?: { startDate?: string; endDate?: string; category?: string }) {
    loading.value = true;
    error.value = null;

    try {
      expenses.value = await expenseAPI.getAll(params);
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch expenses';
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function fetchStats(params?: { startDate?: string; endDate?: string }) {
    try {
      stats.value = await expenseAPI.getStats(params);
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch stats';
      throw e;
    }
  }

  async function createExpense(expense: NewExpense) {
    loading.value = true;
    error.value = null;

    try {
      const created = await expenseAPI.create(expense);
      expenses.value.unshift(created);
      return created;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create expense';
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function updateExpense(id: number, expense: Partial<NewExpense>) {
    loading.value = true;
    error.value = null;

    try {
      const updated = await expenseAPI.update(id, expense);
      const index = expenses.value.findIndex((e) => e.id === id);
      if (index !== -1) {
        expenses.value[index] = updated;
      }
      return updated;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update expense';
      throw e;
    } finally {
      loading.value = false;
    }
  }

  async function deleteExpense(id: number) {
    loading.value = true;
    error.value = null;

    try {
      await expenseAPI.delete(id);
      expenses.value = expenses.value.filter((e) => e.id !== id);
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete expense';
      throw e;
    } finally {
      loading.value = false;
    }
  }

  return {
    // State
    expenses,
    stats,
    loading,
    error,

    // Computed
    totalExpenses,
    expensesByCategory,

    // Actions
    fetchExpenses,
    fetchStats,
    createExpense,
    updateExpense,
    deleteExpense,
  };
});
