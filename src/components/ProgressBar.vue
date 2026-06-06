<template>
  <div class="progress-bar">
    <span class="time-label">{{ store.formattedCurrentTime }}</span>
    <div class="slider-container">
      <el-slider
        v-model="sliderValue"
        :min="0"
        :max="store.currentSong ? store.currentSong.duration : 100"
        :show-tooltip="false"
        size="small"
        @input="onSeek"
      />
    </div>
    <span class="time-label">{{ store.formattedDuration }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePlayerStore } from '../stores/player.js'

const store = usePlayerStore()

const sliderValue = computed({
  get: () => store.currentTime,
  set: () => {}
})

function onSeek(val) {
  store.seekTo(val)
}
</script>

<style scoped>
.progress-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.time-label {
  font-size: 12px;
  color: var(--text-muted);
  min-width: 40px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.slider-container {
  flex: 1;
}
</style>
