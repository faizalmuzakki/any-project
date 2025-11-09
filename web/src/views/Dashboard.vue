<template>
  <div class="container">
    <ExpenseStats :stats="expenseStore.stats" />

    <div class="dashboard-grid">
      <div class="dashboard-form">
        <ExpenseForm
          :editing-expense="editingExpense"
          :loading="expenseStore.loading"
          :error="expenseStore.error"
          @submit="handleSubmit"
          @cancel="handleCancel"
        />
      </div>

      <div class="dashboard-list">
        <ExpenseList
          :expenses="expenseStore.expenses"
          :loading="expenseStore.loading"
          @edit="handleEdit"
          @delete="handleDelete"
        />
      </div>
    </div>

    <div v-if="expenseStore.error && !editingExpense" class="error">
      {{ expenseStore.error }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useExpenseStore } from '@/stores/expense';
import ExpenseForm from '@/components/ExpenseForm.vue';
import ExpenseList from '@/components/ExpenseList.vue';
import ExpenseStats from '@/components/ExpenseStats.vue';
import type { Expense, NewExpense } from '@/types/expense';

const expenseStore = useExpenseStore();
const editingExpense = ref<Expense | null>(null);

onMounted(async () => {
  await Promise.all([
    expenseStore.fetchExpenses(),
    expenseStore.fetchStats(),
  ]);
});

async function handleSubmit(expense: NewExpense) {
  try {
    if (editingExpense.value) {
      await expenseStore.updateExpense(editingExpense.value.id, expense);
      editingExpense.value = null;
    } else {
      await expenseStore.createExpense(expense);
    }

    // Refresh stats after creating/updating
    await expenseStore.fetchStats();
  } catch (error) {
    console.error('Failed to save expense:', error);
  }
}

function handleEdit(expense: Expense) {
  editingExpense.value = expense;
  // Scroll to form
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function handleDelete(id: number) {
  if (!confirm('Are you sure you want to delete this expense?')) {
    return;
  }

  try {
    await expenseStore.deleteExpense(id);
    // Refresh stats after deleting
    await expenseStore.fetchStats();
  } catch (error) {
    console.error('Failed to delete expense:', error);
  }
}

function handleCancel() {
  editingExpense.value = null;
}
</script>

<style scoped>
.dashboard-grid {
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 2rem;
  margin-top: 2rem;
}

.error {
  margin-top: 1rem;
}

@media (max-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-form {
    order: 2;
  }

  .dashboard-list {
    order: 1;
  }
}
</style>
