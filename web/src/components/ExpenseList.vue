<template>
  <div class="card">
    <div class="list-header">
      <h2>Recent Expenses</h2>
      <div class="filters">
        <input
          v-model="categoryFilter"
          type="text"
          class="form-control"
          placeholder="Filter by category..."
        />
      </div>
    </div>

    <div v-if="loading" class="loading">Loading expenses...</div>

    <div v-else-if="filteredExpenses.length === 0" class="empty-state">
      <p>No expenses found. Add your first expense!</p>
    </div>

    <div v-else class="expense-list">
      <div
        v-for="expense in filteredExpenses"
        :key="expense.id"
        class="expense-item"
      >
        <div class="expense-info">
          <div class="expense-amount">{{ formatCurrency(expense.amount) }}</div>
          <div class="expense-category">{{ expense.category }}</div>
          <div v-if="expense.description" class="expense-description">
            {{ expense.description }}
          </div>
          <div class="expense-date">{{ formatDate(expense.date) }}</div>
        </div>

        <div class="expense-actions">
          <button
            class="btn btn-secondary btn-sm"
            @click="$emit('edit', expense)"
          >
            Edit
          </button>
          <button
            class="btn btn-danger btn-sm"
            @click="$emit('delete', expense.id)"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Expense } from '@/types/expense';

const props = defineProps<{
  expenses: Expense[];
  loading?: boolean;
}>();

defineEmits<{
  edit: [expense: Expense];
  delete: [id: number];
}>();

const categoryFilter = ref('');

const filteredExpenses = computed(() => {
  if (!categoryFilter.value) {
    return props.expenses;
  }

  return props.expenses.filter((expense) =>
    expense.category.toLowerCase().includes(categoryFilter.value.toLowerCase())
  );
});

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
</script>

<style scoped>
.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

h2 {
  margin: 0;
  color: #333;
  font-size: 1.5rem;
}

.filters {
  max-width: 300px;
  flex: 1;
}

.expense-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.expense-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 6px;
  border-left: 4px solid #667eea;
  transition: transform 0.2s;
}

.expense-item:hover {
  transform: translateX(4px);
}

.expense-info {
  flex: 1;
}

.expense-amount {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.25rem;
}

.expense-category {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #667eea;
  color: white;
  border-radius: 12px;
  font-size: 0.875rem;
  text-transform: capitalize;
  margin-bottom: 0.5rem;
}

.expense-description {
  color: #6c757d;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.expense-date {
  color: #6c757d;
  font-size: 0.85rem;
}

.expense-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-sm {
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: #6c757d;
}

.empty-state p {
  margin: 0;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .expense-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .expense-actions {
    margin-top: 1rem;
    width: 100%;
  }

  .expense-actions button {
    flex: 1;
  }
}
</style>
