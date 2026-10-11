import { welcomeGreetings } from '../data/greetings'

export default function WelcomeGreetings() {
  return (
    <div className="welcome-greetings" aria-label="Saludos y presentación inicial en tres idiomas">
      <p className="welcome-greetings-label">BIENVENIDA · WELCOME · ALLIN HAMUSQA</p>
      <div className="welcome-greetings-list">
        {welcomeGreetings.map((greeting) => (
          <p key={greeting.language}>
            <span>{greeting.language}</span>
            {greeting.text}
          </p>
        ))}
      </div>
    </div>
  )
}
