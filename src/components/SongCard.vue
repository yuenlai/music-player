<template>
  <div
    class="song-card"
    :class="{ active: isActive }"
    @click="$emit('play')"
  >
    <div class="song-cover" :style="{ backgroundColor: song.coverColor }">
      <span class="cover-emoji">{{ song.cover }}</span>
      <div v-if="isActive && isPlaying" class="playing-indicator">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </div>
    </div>
    <div class="song-info">
      <div class="song-title">{{ song.title }}</div>
      <div class="song-artist">{{ song.artist }}</div>
    </div>
    <div class="song-duration">{{ formattedDuration }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  song: { type: Object, required: true },
  isActive: { type: Boolean, default: false },
  isPlaying: { type: Boolean, default: false }
})

defineEmits(['play'])

const formattedDuration = computed(() => {
  const mins = Math.floor(props.song.duration / 60)
  const secs = props.song.duration % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
})
</script>

<style scoped>
.song-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: all var(--transition-normal);
  border: 1px solid transparent;
}

.song-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: var(--border-color);
}

.song-card.active {
  background: rgba(233, 69, 96, 0.1);
  border-color: rgba(233, 69, 96, 0.3);
}

.song-cover {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
}

.cover-emoji {
  font-size: 20px;
  transition: opacity var(--transition-fast);
}

.playing-indicator {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 3px;
  padding-bottom: 8px;
}

.playing-indicator .bar {
  width: 3px;
  background: var(--accent-color);
  border-radius: 2px;
  animation: barAnim 0.8s ease-in-out infinite alternate;
}

.playing-indicator .bar:nth-child(1) { height: 8px; animation-delay: 0s; }
.playing-indicator .bar:nth-child(2) { height: 14px; animation-delay: 0.2s; }
.playing-indicator .bar:nth-child(3) { height: 10px; animation-delay: 0.4s; }

@keyframes barAnim {
  from { height: 4px; }
  to { height: 18px; }
}

.song-info {
  flex: 1;
  min-width: 0;
}

.song-title {
  font-size: 14px;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 500;
}

.active .song-title {
  color: var(--accent-color);
}

.song-artist {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 2px;
}

.song-duration {
  font-size: 12px;
  color: var(--text-muted);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
</style>
