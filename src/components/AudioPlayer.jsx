import { useRef, useState } from 'react'
import styles from './AudioPlayer.module.css'

function formatTime(time) {
  if (!Number.isFinite(time)) return '0:00'

  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60).toString().padStart(2, '0')
  return `${minutes}:${seconds}`
}

function AudioPlayer({ src, title }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState('')

  const togglePlayback = () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      setError('')
      audio.play().catch(() => {
        setError('Não foi possível reproduzir esta faixa.')
      })
    } else {
      audio.pause()
    }
  }

  const seek = (event) => {
    const time = Number(event.target.value)
    if (!audioRef.current) return

    audioRef.current.currentTime = time
    setCurrentTime(time)
  }

  return (
    <div className={`${styles.player} ${isPlaying ? styles.playing : ''}`}>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => setError('Não foi possível carregar esta faixa.')}
      />

      <div className={styles.details}>
        <p className={styles.title}>{title}</p>
        <p className={styles.subtitle}>Faixa autoral · MP3</p>
      </div>

      <div className={styles.controls}>
        <button
          className={styles.playButton}
          type="button"
          onClick={togglePlayback}
          aria-label={`${isPlaying ? 'Pausar' : 'Reproduzir'} ${title}`}
          aria-pressed={isPlaying}
        >
          <span className={isPlaying ? styles.pauseIcon : styles.playIcon} aria-hidden="true" />
        </button>

        <span className={styles.time}>{formatTime(currentTime)}</span>
        <input
          className={styles.progress}
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={duration ? currentTime : 0}
          style={{ '--progress': `${duration ? (currentTime / duration) * 100 : 0}%` }}
          onChange={seek}
          disabled={!duration}
          aria-label={`Progresso de ${title}`}
          aria-valuetext={`${formatTime(currentTime)} de ${formatTime(duration)}`}
        />
        <span className={styles.time}>{formatTime(duration)}</span>
      </div>

      {error && <p className={styles.error} role="alert">{error}</p>}
    </div>
  )
}

export default AudioPlayer
