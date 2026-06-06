<template>
  <div class="playlist">
    <div class="playlist-header">
      <h3>播放列表</h3>
      <el-tag size="small" type="info" round>{{ store.songs.length }} 首</el-tag>
    </div>
    <el-scrollbar class="playlist-scroll">
      <div class="playlist-list">
        <SongCard
          v-for="(song, index) in store.songs"
          :key="song.id"
          :song="song"
          :is-active="index === store.currentIndex"
          :is-playing="store.isPlaying && index === store.currentIndex"
          @play="store.playSong(index)"
        />
      </div>
    </el-scrollbar>
  </div>
</template>

<script setup>
import { usePlayerStore } from '../stores/player.js'
import SongCard from './SongCard.vue'

const store = usePlayerStore()
</script>

<style scoped>
.playlist {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--bg-secondary);
  border-radius: 16px;
  overflow: hidden;
}

.playlist-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 12px;
  border-bottom: 1px solid var(--border-color);
}

.playlist-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.playlist-scroll {
  flex: 1;
  overflow: hidden;
}

.playlist-list {
  padding: 8px 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>
