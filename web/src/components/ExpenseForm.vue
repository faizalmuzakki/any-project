<template>
  <div class="card">
    <h2>{{ editingExpense ? 'Edit Expense' : 'Add New Expense' }}</h2>

    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="amount">Amount (IDR)</label>
        <input
          id="amount"
          v-model.number="form.amount"
          type="number"
          class="form-control"
          placeholder="50000"
          required
          min="0"
          step="0.01"
        />
      </div>

      <div class="form-group">
        <label for="category">Category</label>
        <input
          id="category"
          v-model="form.category"
          type="text"
          class="form-control"
          placeholder="lunch, transport, etc."
          required
        />
      </div>

      <div class="form-group">
        <label for="description">Description (optional)</label>
        <input
          id="description"
          v-model="form.description"
          type="text"
          class="form-control"
          placeholder="nasi goreng, grab bike, etc."
        />
      </div>

      <div class="form-group">
        <label for="date">Date</label>
        <input
          id="date"
          v-model="form.date"
          type="date"
          class="form-control"
          required
        />
      </div>

      <div class="form-actions">
        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Saving...' : editingExpense ? 'Update' : 'Add Expense' }}
        </button>
        <button
          v-if="editingExpense"
          type="button"
          class="btn btn-secondary"
          @click="handleCancel"
        >
          Cancel
        </button>
      </div>

      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue';
import type { Expense, NewExpense } from '@/types/expense';

const props = defineProps<{
  editingExpense?: Expense | null;
  loading?: boolean;
  error?: string | null;
}>();

const emit = defineEmits<{
  submit: [expense: NewExpense];
  cancel: [];
}>();

const form = reactive<NewExpense>({
  amount: 0,
  category: '',
  description: '',
  date: new Date().toISOString().split('T')[0],
});

// Watch for editing expense changes
watch(
  () => props.editingExpense,
  (expense) => {
    if (expense) {
      form.amount = expense.amount;
      form.category = expense.category;
      form.description = expense.description || '';
      form.date = expense.date;
    } else {
      resetForm();
    }
  }
);

function handleSubmit() {
  emit('submit', { ...form });
}

function handleCancel() {
  emit('cancel');
  resetForm();
}

function resetForm() {
  form.amount = 0;
  form.category = '';
  form.description = '';
  form.date = new Date().toISOString().split('T')[0];
}
</script>

<style scoped>
h2 {
  margin-bottom: 1.5rem;
  color: #333;
  font-size: 1.5rem;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.error {
  margin-top: 1rem;
}
</style>
