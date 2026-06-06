<template>
  <div class="play-mode-toggle">
    <el-tooltip :content="modeLabel" placement="top">
      <el-button
        circle
        size="small"
        class="mode-btn"
        @click="store.cyclePlayMode()"
      >
        <el-icon :size="18">
          <component :is="modeIcon" />
        </el-icon>
      </el-button>
    </el-tooltip>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player.js'
import { Refresh, RefreshRight, Switch } from '@element-plus/icons-vue'

const store = usePlayerStore()

const modeIcon = computed(() => {
  switch (store.playMode) {
    case 'shuffle': return Switch
    case 'repeat': return RefreshRight
    default: return Refresh
  }
})

const modeLabel = computed(() => {
  switch (store.playMode) {
    case 'shuffle': return '随机播放'
    case 'repeat': return '单曲循环'
    default: return '顺序播放'
  }
})
</script>

<style scoped>
.play-mode-toggle {
  display: flex;
  align-items: center;
}

.mode-btn {
  background: transparent !important;
  border: 1px solid var(--border-color) !important;
  color: var(--text-secondary) !important;
  transition: all var(--transition-normal);
}

.mode-btn:hover {
  color: var(--accent-color) !important;
  border-color: var(--accent-color) !important;
}
</style>
