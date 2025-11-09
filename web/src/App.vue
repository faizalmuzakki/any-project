<template>
  <div id="app">
    <header class="header">
      <div class="container">
        <h1>💰 Expense Tracker</h1>
        <p class="subtitle">Cloudflare Full-Stack App</p>
      </div>
    </header>

    <main class="main">
      <router-view />
    </main>

    <footer class="footer">
      <div class="container">
        <p>Built with Cloudflare Workers + D1 + Pages</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Main app component
</script>

<style scoped>
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header h1 {
  margin: 0;
  font-size: 2rem;
}

.subtitle {
  margin: 0.5rem 0 0;
  opacity: 0.9;
  font-size: 0.9rem;
}

.main {
  min-height: calc(100vh - 200px);
  padding: 2rem 0;
}

.footer {
  background: #f8f9fa;
  padding: 1.5rem 0;
  text-align: center;
  color: #6c757d;
  font-size: 0.875rem;
  border-top: 1px solid #e9ecef;
}

.footer p {
  margin: 0;
}
</style>
