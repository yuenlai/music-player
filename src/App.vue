<template>
  <div class="app-container dark">
    <Home />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { usePlayerStore } from './stores/player.js'
import Home from './views/Home.vue'

const playerStore = usePlayerStore()

onMounted(() => {
  playerStore.init()
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

:root {
  --bg-primary: #1a1a2e;
  --bg-secondary: #16213e;
  --bg-tertiary: #0f3460;
  --accent-color: #e94560;
  --accent-hover: #ff6b81;
  --text-primary: #ffffff;
  --text-secondary: #b8b8d1;
  --text-muted: #6c6c8a;
  --border-color: rgba(255, 255, 255, 0.08);
  --transition-fast: 150ms ease;
  --transition-normal: 300ms ease;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
}

.app-container {
  width: 100%;
  height: 100%;
  background-color: var(--bg-primary);
}

.dark {
  color-scheme: dark;
}

/* Element Plus dark overrides */
.el-slider__runway {
  background-color: rgba(255, 255, 255, 0.1) !important;
}

.el-slider__bar {
  background-color: var(--accent-color) !important;
}

.el-slider__button {
  border-color: var(--accent-color) !important;
  background-color: var(--accent-color) !important;
}

.el-scrollbar__bar.is-horizontal {
  display: none;
}

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.25);
}
</style>
