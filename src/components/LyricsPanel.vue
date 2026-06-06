<template>
  <div class="lyrics-panel">
    <div class="lyrics-header">
      <h4>歌词</h4>
    </div>
    <el-scrollbar ref="scrollbarRef" class="lyrics-scroll">
      <div class="lyrics-content" ref="lyricsContentRef">
        <template v-if="hasLyrics">
          <div
            v-for="(line, index) in store.currentSong.lyrics"
            :key="index"
            class="lyric-line"
            :class="{
              current: index === store.currentLyricIndex,
              past: index < store.currentLyricIndex,
              future: index > store.currentLyricIndex
            }"
            :ref="el => setLineRef(el, index)"
          >
            {{ line.text }}
          </div>
        </template>
        <div v-else class="no-lyrics">
          暂无歌词
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { usePlayerStore } from '../stores/player.js'

const store = usePlayerStore()
const scrollbarRef = ref(null)
const lyricsContentRef = ref(null)
const lineRefs = ref({})

function setLineRef(el, index) {
  if (el) lineRefs.value[index] = el
}

const hasLyrics = computed(() => {
  return store.currentSong && store.currentSong.lyrics && store.currentSong.lyrics.length > 0
})

watch(() => store.currentLyricIndex, async (newIndex) => {
  if (newIndex < 0) return
  await nextTick()
  const el = lineRefs.value[newIndex]
  if (el && scrollbarRef.value) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}, { immediate: false })

watch(() => store.currentSong, () => {
  lineRefs.value = {}
})
</script>

<style scoped>
.lyrics-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--bg-secondary);
  border-radius: 16px;
  overflow: hidden;
}

.lyrics-header {
  padding: 20px 24px 12px;
  border-bottom: 1px solid var(--border-color);
}

.lyrics-header h4 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.lyrics-scroll {
  flex: 1;
  overflow: hidden;
}

.lyrics-content {
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  min-height: 100%;
}

.lyric-line {
  font-size: 15px;
  line-height: 1.8;
  text-align: center;
  transition: all 0.4s ease;
  padding: 4px 16px;
  border-radius: 6px;
  max-width: 100%;
}

.lyric-line.current {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  background: rgba(233, 69, 96, 0.15);
}

.lyric-line.past {
  color: var(--text-secondary);
  opacity: 0.55;
}

.lyric-line.future {
  color: var(--text-muted);
  opacity: 0.35;
}

.no-lyrics {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: var(--text-muted);
  font-size: 16px;
}
</style>
