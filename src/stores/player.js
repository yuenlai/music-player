import { defineStore } from 'pinia'
import { songs as allSongs } from '../data/songs.js'

export const usePlayerStore = defineStore('player', {
  state: () => ({
    songs: [],
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    volume: 80,
    previousVolume: 80,
    isMuted: false,
    playMode: 'sequence', // 'sequence' | 'shuffle' | 'repeat'
    currentIndex: 0,
    showMiniPlayer: false,
    _timer: null
  }),

  getters: {
    currentLyricIndex() {
      if (!this.currentSong || !this.currentSong.lyrics) return -1
      const lyrics = this.currentSong.lyrics
      const time = this.currentTime
      for (let i = lyrics.length - 1; i >= 0; i--) {
        if (time >= lyrics[i].time) {
          return i
        }
      }
      return 0
    },
    progress() {
      if (!this.currentSong) return 0
      return (this.currentTime / this.currentSong.duration) * 100
    },
    formattedCurrentTime() {
      return formatTime(this.currentTime)
    },
    formattedDuration() {
      if (!this.currentSong) return '0:00'
      return formatTime(this.currentSong.duration)
    }
  },

  actions: {
    init() {
      this.songs = allSongs
      if (this.songs.length > 0) {
        this.currentSong = this.songs[0]
        this.currentIndex = 0
      }
    },

    play() {
      this.isPlaying = true
      this._startTimer()
    },

    pause() {
      this.isPlaying = false
      this._stopTimer()
    },

    togglePlay() {
      if (this.isPlaying) {
        this.pause()
      } else {
        this.play()
      }
    },

    next() {
      if (this.songs.length === 0) return

      if (this.playMode === 'repeat') {
        this.currentTime = 0
        this.play()
        return
      }

      if (this.playMode === 'shuffle') {
        let nextIndex
        do {
          nextIndex = Math.floor(Math.random() * this.songs.length)
        } while (nextIndex === this.currentIndex && this.songs.length > 1)
        this.playSong(nextIndex)
        return
      }

      // sequence
      const nextIndex = (this.currentIndex + 1) % this.songs.length
      this.playSong(nextIndex)
    },

    prev() {
      if (this.songs.length === 0) return

      if (this.currentTime > 3) {
        this.currentTime = 0
        return
      }

      const prevIndex = (this.currentIndex - 1 + this.songs.length) % this.songs.length
      this.playSong(prevIndex)
    },

    seekTo(time) {
      this.currentTime = Math.max(0, Math.min(time, this.currentSong.duration))
    },

    setVolume(vol) {
      this.volume = Math.max(0, Math.min(100, vol))
      if (this.volume > 0) {
        this.isMuted = false
        this.previousVolume = this.volume
      }
    },

    toggleMute() {
      if (this.isMuted) {
        this.isMuted = false
        this.volume = this.previousVolume || 80
      } else {
        this.previousVolume = this.volume
        this.isMuted = true
        this.volume = 0
      }
    },

    setPlayMode(mode) {
      this.playMode = mode
    },

    cyclePlayMode() {
      const modes = ['sequence', 'shuffle', 'repeat']
      const currentIndex = modes.indexOf(this.playMode)
      this.playMode = modes[(currentIndex + 1) % modes.length]
    },

    playSong(index) {
      this._stopTimer()
      this.currentIndex = index
      this.currentSong = this.songs[index]
      this.currentTime = 0
      this.play()
    },

    toggleMiniPlayer() {
      this.showMiniPlayer = !this.showMiniPlayer
    },

    _startTimer() {
      this._stopTimer()
      this._timer = setInterval(() => {
        if (this.currentTime < this.currentSong.duration) {
          this.currentTime += 1
        } else {
          this.next()
        }
      }, 1000)
    },

    _stopTimer() {
      if (this._timer) {
        clearInterval(this._timer)
        this._timer = null
      }
    }
  }
})

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}
