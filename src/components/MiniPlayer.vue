<template>
  <transition name="slide-up">
    <div v-if="store.showMiniPlayer" class="mini-player">
      <div class="mini-progress">
        <div
          class="mini-progress-bar"
          :style="{ width: store.progress + '%' }"
        ></div>
      </div>
      <div class="mini-content">
        <div class="mini-cover" :class="{ spinning: store.isPlaying }" :style="{ backgroundColor: store.currentSong?.coverColor || '#333' }">
          <span class="mini-emoji">{{ store.currentSong?.cover || '🎵' }}</span>
        </div>
        <div class="mini-info">
          <span class="mini-title">{{ store.currentSong?.title || '未选择' }}</span>
          <span class="mini-artist">{{ store.currentSong?.artist || '-' }}</span>
        </div>
        <div class="mini-controls">
          <el-button circle size="small" class="mini-btn" @click="store.prev()">
            <el-icon><DArrowLeft /></el-icon>
          </el-button>
          <el-button circle size="small" class="mini-play-btn" @click="store.togglePlay()">
            <el-icon :size="18">
              <VideoPause v-if="store.isPlaying" />
              <VideoPlay v-else />
            </el-icon>
          </el-button>
          <el-button circle size="small" class="mini-btn" @click="store.next()">
            <el-icon><DArrowRight /></el-icon>
          </el-button>
        </div>
        <el-button circle size="small" class="mini-btn expand-btn" @click="store.toggleMiniPlayer()">
          <el-icon><ArrowUp /></el-icon>
        </el-button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { usePlayerStore } from '../stores/player.js'
import { DArrowLeft, DArrowRight, VideoPlay, VideoPause, ArrowUp } from '@element-plus/icons-vue'

const store = usePlayerStore()
</script>

<style scoped>
.mini-player {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  z-index: 1000;
  backdrop-filter: blur(20px);
}

.mini-progress {
  height: 3px;
  background: rgba(255, 255, 255, 0.08);
  position: relative;
}

.mini-progress-bar {
  height: 100%;
  background: var(--accent-color);
  transition: width 0.3s linear;
}

.mini-content {
  display: flex;
  align-items: center;
  padding: 10px 20px;
  gap: 16px;
}

.mini-cover {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.mini-cover.spinning {
  animation: spin 10s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.mini-emoji {
  font-size: 18px;
}

.mini-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.mini-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mini-artist {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mini-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.mini-btn {
  background: transparent !important;
  border: 1px solid var(--border-color) !important;
  color: var(--text-secondary) !important;
}

.mini-btn:hover {
  color: var(--accent-color) !important;
  border-color: var(--accent-color) !important;
}

.mini-play-btn {
  background: var(--accent-color) !important;
  border: none !important;
  color: #fff !important;
}

.mini-play-btn:hover {
  background: var(--accent-hover) !important;
}

.expand-btn {
  margin-left: 4px;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
