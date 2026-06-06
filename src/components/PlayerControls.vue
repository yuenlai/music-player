<template>
  <div class="player-controls">
    <PlayModeToggle />
    <div class="main-controls">
      <el-button
        circle
        size="large"
        class="ctrl-btn"
        @click="store.prev()"
      >
        <el-icon :size="22"><DArrowLeft /></el-icon>
      </el-button>

      <el-button
        circle
        size="large"
        class="play-btn"
        @click="store.togglePlay()"
      >
        <el-icon :size="28">
          <VideoPause v-if="store.isPlaying" />
          <VideoPlay v-else />
        </el-icon>
      </el-button>

      <el-button
        circle
        size="large"
        class="ctrl-btn"
        @click="store.next()"
      >
        <el-icon :size="22"><DArrowRight /></el-icon>
      </el-button>
    </div>
    <div class="right-controls">
      <VolumeControl />
    </div>
  </div>
</template>

<script setup>
import { usePlayerStore } from '../stores/player.js'
import PlayModeToggle from './PlayModeToggle.vue'
import VolumeControl from './VolumeControl.vue'
import { DArrowLeft, DArrowRight, VideoPlay, VideoPause } from '@element-plus/icons-vue'

const store = usePlayerStore()
</script>

<style scoped>
.player-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  gap: 16px;
}

.main-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.ctrl-btn {
  background: transparent !important;
  border: 1px solid var(--border-color) !important;
  color: var(--text-primary) !important;
  transition: all var(--transition-normal);
}

.ctrl-btn:hover {
  color: var(--accent-color) !important;
  border-color: var(--accent-color) !important;
  transform: scale(1.05);
}

.play-btn {
  width: 60px !important;
  height: 60px !important;
  background: var(--accent-color) !important;
  border: none !important;
  color: #fff !important;
  transition: all var(--transition-normal);
  box-shadow: 0 4px 20px rgba(233, 69, 96, 0.4);
}

.play-btn:hover {
  background: var(--accent-hover) !important;
  transform: scale(1.08);
  box-shadow: 0 6px 25px rgba(233, 69, 96, 0.5);
}

.right-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>
