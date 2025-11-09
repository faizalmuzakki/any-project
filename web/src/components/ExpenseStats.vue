<template>
  <div class="stats-container">
    <div class="card stat-card">
      <div class="stat-label">Total Expenses</div>
      <div class="stat-value">{{ formatCurrency(stats?.total || 0) }}</div>
    </div>

    <div class="card stat-card">
      <div class="stat-label">Total Transactions</div>
      <div class="stat-value">{{ stats?.count || 0 }}</div>
    </div>

    <div class="card stat-card">
      <div class="stat-label">Average per Transaction</div>
      <div class="stat-value">
        {{ formatCurrency(stats ? stats.total / stats.count : 0) }}
      </div>
    </div>

    <div v-if="stats?.byCategory" class="card category-stats">
      <h3>By Category</h3>
      <div class="category-list">
        <div
          v-for="(data, category) in stats.byCategory"
          :key="category"
          class="category-item"
        >
          <div class="category-name">{{ category }}</div>
          <div class="category-details">
            <span class="category-count">{{ data.count }} transactions</span>
            <span class="category-total">{{ formatCurrency(data.total) }}</span>
          </div>
          <div class="category-bar">
            <div
              class="category-bar-fill"
              :style="{ width: `${(data.total / stats.total) * 100}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ExpenseStats } from '@/types/expense';

defineProps<{
  stats: ExpenseStats | null;
}>();

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}
</script>

<style scoped>
.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  text-align: center;
  padding: 1.5rem;
}

.stat-label {
  font-size: 0.875rem;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #667eea;
}

.category-stats {
  grid-column: 1 / -1;
}

.category-stats h3 {
  margin-bottom: 1.5rem;
  color: #333;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.category-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 6px;
}

.category-name {
  font-weight: 600;
  text-transform: capitalize;
  margin-bottom: 0.5rem;
  color: #333;
}

.category-details {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
}

.category-count {
  color: #6c757d;
}

.category-total {
  font-weight: 600;
  color: #667eea;
}

.category-bar {
  height: 8px;
  background: #e9ecef;
  border-radius: 4px;
  overflow: hidden;
}

.category-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}
</style>
