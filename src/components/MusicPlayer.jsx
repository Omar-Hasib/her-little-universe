
import { useState, useRef, useEffect } from 'react'
import { Music2, Play, Pause, Volume2 } from 'lucide-react'
import { tawhi } from '../data/tawhiData'

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const audioRef = useRef(null)

  const tracks = tawhi.music || []

  const toggle = async () => {
    console.log("PLAY BUTTON CLICKED!", tracks)

    if (!tracks.length) {
      alert('Please add a song in tawhiData.js')
      return
    }

    if (!audioRef.current) {
      const audio = new Audio()
      audio.preload = 'auto'
      audio.loop = true
      audio.volume = 0.55

      audio.src = new URL(
        tracks[0].src,
        window.location.origin
      ).href

      audio.addEventListener('error', () => {
  console.log('AUDIO URL:', audio.src)
  console.log('AUDIO ERROR CODE:', audio.error?.code)
  console.log('AUDIO ERROR MESSAGE:', audio.error?.message)

  setError(true)
  setPlaying(false)

      })

      audioRef.current = audio
    }

    const audio = audioRef.current

    if (audio.paused) {
      try {
        setError(false)
        await audio.play()
        setPlaying(true)
      } catch (err) {
        console.error('Music playback error:', err)
        setPlaying(false)
        setError(true)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  return (
    <div className="music-pill glass">
      <span className="music-disc">
        <Music2 size={16} />
      </span>

      <span className="music-label">
        <b>{tracks.length ? tracks[0].title : 'A song for the mood'}</b>
        <small>
          {error
            ? 'Music could not load'
            : tracks.length
              ? tracks[0].artist
              : 'Add a favourite track'}
        </small>
      </span>

      <button
        className="play-button"
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>

      <Volume2 className="music-volume" size={15} />
    </div>
  )
}
