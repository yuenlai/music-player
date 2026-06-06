<template>
  <div class="now-playing">
    <transition name="fade" mode="out-in">
      <div class="cover-wrapper" :key="store.currentSong?.id">
        <div
          class="cover-art"
          :class="{ spinning: store.isPlaying }"
          :style="{ backgroundColor: store.currentSong?.coverColor || '#333' }"
        >
          <div class="cover-inner">
            <span class="cover-emoji">{{ store.currentSong?.cover || '🎵' }}</span>
          </div>
          <div class="vinyl-hole"></div>
        </div>
      </div>
    </transition>

    <transition name="slide-fade" mode="out-in">
      <div class="song-meta" :key="store.currentSong?.id">
        <h2 class="song-title">{{ store.currentSong?.title || '未选择歌曲' }}</h2>
        <p class="song-artist">{{ store.currentSong?.artist || '-' }}</p>
        <el-tag size="small" type="info" round>{{ store.currentSong?.album || '-' }}</el-tag>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { usePlayerStore } from '../stores/player.js'

const store = usePlayerStore()
</script>

<style scoped>
.now-playing {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  padding: 24px 0;
}

.cover-wrapper {
  position: relative;
}

.cover-art {
  width: 240px;
  height: 240px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4);
  transition: box-shadow var(--transition-normal);
}

.cover-art.spinning {
  animation: spin 20s linear infinite;
  box-shadow: 0 8px 50px rgba(233, 69, 96, 0.3);
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.cover-inner {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.cover-emoji {
  font-size: 42px;
}

.vinyl-hole {
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--bg-primary);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
}

.song-meta {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.song-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.5px;
}

.song-artist {
  font-size: 15px;
  color: var(--text-secondary);
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-fade-enter-active {
  transition: all 0.4s ease-out;
}
.slide-fade-leave-active {
  transition: all 0.3s ease-in;
}
.slide-fade-enter-from {
  transform: translateY(12px);
  opacity: 0;
}
.slide-fade-leave-to {
  transform: translateY(-12px);
  opacity: 0;
}
</style>
