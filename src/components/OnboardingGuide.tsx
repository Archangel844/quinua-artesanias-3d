import { useState } from 'react'

interface OnboardingGuideProps {
  storageKey: string
}

export default function OnboardingGuide({ storageKey }: OnboardingGuideProps) {
  const [visible, setVisible] = useState(() => localStorage.getItem(storageKey) !== 'dismissed')
  if (!visible) return null

  const dismiss = () => {
    localStorage.setItem(storageKey, 'dismissed')
    setVisible(false)
  }

  return (
    <div className="onboarding-backdrop">
      <div className="onboarding-card" role="dialog" aria-modal="true" aria-labelledby="guide-title">
        <p className="eyebrow">ANTES DE EMPEZAR</p>
        <h2 id="guide-title">Mira más de cerca.</h2>
        <ol>
          <li><span>01</span><div><strong>Gira</strong><small>Arrastra el modelo para verlo desde todos los ángulos.</small></div></li>
          <li><span>02</span><div><strong>Acerca</strong><small>Usa el gesto de pinza o la rueda del mouse.</small></div></li>
          <li><span>03</span><div><strong>Proyecta</strong><small>Activa RA si tu dispositivo muestra el botón disponible.</small></div></li>
        </ol>
        <button className="button button-primary" type="button" onClick={dismiss}>Entendido</button>
      </div>
    </div>
  )
}
