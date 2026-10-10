import { useState } from 'react'
import type { AudioNarration as AudioNarrationData } from '../types/catalog'

interface AudioNarrationProps {
  audios: AudioNarrationData[]
}

export default function AudioNarration({ audios }: AudioNarrationProps) {
  const [activeLanguage, setActiveLanguage] = useState(audios[0]?.language)

  if (!audios.length) return null
  const activeAudio = audios.find((audio) => audio.language === activeLanguage) ?? audios[0]

  return (
    <section className="narration-panel" aria-labelledby="narration-title">
      <div className="section-heading narration-heading">
        <div>
          <p className="eyebrow">LA VOZ DE LA PIEZA</p>
          <h2 id="narration-title">Escucha su historia.</h2>
        </div>
        <span className="audio-icon" aria-hidden="true">◖))</span>
      </div>
      <div className="language-tabs" role="tablist" aria-label="Idiomas de la narración">
        {audios.map((audio) => (
          <button
            key={audio.language}
            type="button"
            role="tab"
            aria-selected={activeAudio.language === audio.language}
            className={activeAudio.language === audio.language ? 'is-active' : ''}
            onClick={() => setActiveLanguage(audio.language)}
          >
            {audio.language}
          </button>
        ))}
      </div>
      <div className="narration-content">
        <p className="narration-label">{activeAudio.label}</p>
        {activeAudio.src ? (
          <audio controls preload="none" src={activeAudio.src} aria-label={activeAudio.label}>
            <track kind="captions" />
          </audio>
        ) : (
          <p className="audio-unavailable">Grabación de audio pendiente. Mientras tanto, puedes leer la transcripción.</p>
        )}
        <p className="transcript"><strong>Transcripción</strong>{activeAudio.transcript}</p>
      </div>
    </section>
  )
}
