<template>
  <div class="volume-control">
    <el-button
      circle
      size="small"
      class="vol-btn"
      @click="store.toggleMute()"
    >
      <el-icon :size="18">
        <component :is="volumeIcon" />
      </el-icon>
    </el-button>
    <div class="slider-wrapper">
      <el-slider
        v-model="sliderValue"
        :min="0"
        :max="100"
        :show-tooltip="false"
        size="small"
        @input="onVolumeChange"
      />
    </div>
    <span class="vol-label">{{ store.volume }}%</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player.js'
import { Mute, Headset, Service } from '@element-plus/icons-vue'

const store = usePlayerStore()

const sliderValue = computed({
  get: () => store.volume,
  set: () => {}
})

const volumeIcon = computed(() => {
  if (store.isMuted || store.volume === 0) return Mute
  if (store.volume < 50) return Headset
  return Service
})

function onVolumeChange(val) {
  store.setVolume(val)
}
</script>

<style scoped>
.volume-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.vol-btn {
  background: transparent !important;
  border: 1px solid var(--border-color) !important;
  color: var(--text-secondary) !important;
  transition: all var(--transition-normal);
  flex-shrink: 0;
}

.vol-btn:hover {
  color: var(--accent-color) !important;
  border-color: var(--accent-color) !important;
}

.slider-wrapper {
  width: 100px;
}

.vol-label {
  font-size: 12px;
  color: var(--text-muted);
  min-width: 32px;
  text-align: right;
}
</style>
