<template>
  <div class="home" :class="{ 'mini-mode': store.showMiniPlayer }">
    <!-- Header -->
    <header class="home-header">
      <div class="header-left">
        <h1 class="app-title">
          <span class="title-icon">🎵</span>
          音乐播放器
        </h1>
      </div>
      <div class="header-right">
        <el-tooltip :content="store.showMiniPlayer ? '展开播放器' : '迷你模式'" placement="bottom">
          <el-button circle size="small" class="mini-toggle" @click="store.toggleMiniPlayer()">
            <el-icon :size="16">
              <Fold v-if="!store.showMiniPlayer" />
              <Expand v-else />
            </el-icon>
          </el-button>
        </el-tooltip>
      </div>
    </header>

    <!-- Main content area -->
    <main class="home-main">
      <!-- Left panel: Now Playing + Lyrics -->
      <section class="left-panel">
        <div class="now-playing-section">
          <NowPlaying />
        </div>
        <div class="lyrics-section">
          <LyricsPanel />
        </div>
      </section>

      <!-- Right panel: Playlist -->
      <aside class="right-panel">
        <Playlist />
      </aside>
    </main>

    <!-- Bottom player controls -->
    <footer class="home-footer">
      <ProgressBar />
      <PlayerControls />
    </footer>

    <!-- Mini Player overlay -->
    <MiniPlayer />
  </div>
</template>

<script setup>
import { usePlayerStore } from '../stores/player.js'
import NowPlaying from '../components/NowPlaying.vue'
import LyricsPanel from '../components/LyricsPanel.vue'
import Playlist from '../components/Playlist.vue'
import ProgressBar from '../components/ProgressBar.vue'
import PlayerControls from '../components/PlayerControls.vue'
import MiniPlayer from '../components/MiniPlayer.vue'
import { Fold, Expand } from '@element-plus/icons-vue'

const store = usePlayerStore()
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--bg-primary);
  overflow: hidden;
}

.home.mini-mode .home-main,
.home.mini-mode .home-footer,
.home.mini-mode .home-header {
  display: none;
}

/* Header */
.home-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 28px;
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
}

.app-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-icon {
  font-size: 24px;
}

.mini-toggle {
  background: transparent !important;
  border: 1px solid var(--border-color) !important;
  color: var(--text-secondary) !important;
}

.mini-toggle:hover {
  color: var(--accent-color) !important;
  border-color: var(--accent-color) !important;
}

/* Main layout */
.home-main {
  flex: 1;
  display: flex;
  gap: 20px;
  padding: 20px 28px;
  overflow: hidden;
  min-height: 0;
}

.left-panel {
  flex: 6;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  overflow: hidden;
}

.now-playing-section {
  flex-shrink: 0;
}

.lyrics-section {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.right-panel {
  flex: 4;
  min-height: 0;
  overflow: hidden;
}

/* Footer */
.home-footer {
  flex-shrink: 0;
  padding: 8px 28px 20px;
  border-top: 1px solid var(--border-color);
  background: var(--bg-secondary);
}

/* Responsive */
@media (max-width: 900px) {
  .home-main {
    flex-direction: column;
    padding: 12px 16px;
  }

  .left-panel {
    flex: none;
  }

  .right-panel {
    flex: none;
    max-height: 280px;
  }

  .home-header {
    padding: 12px 16px;
  }

  .home-footer {
    padding: 8px 16px 16px;
  }
}
</style>
