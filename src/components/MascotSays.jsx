import FoodCharacter from './FoodCharacter'
import SpeechBubble from './SpeechBubble'
import { StarBurst } from './Stars'

/** Maskot Gizi memberi semangat / petunjuk dengan balon percakapan. */
export default function MascotSays({ text, action = 'idle', talking = false, mood = 'happy', burst = 0, size = 96, character = 'apel', className = '' }) {
  return (
    <div className={`flex items-end justify-center gap-2 ${className}`}>
      <div className="relative shrink-0" style={{ width: size }}>
        <FoodCharacter id={character} size={size} action={action} talking={talking} mood={mood} />
        <StarBurst trigger={burst} />
      </div>
      <SpeechBubble tail="left" className="mb-6 max-w-sm text-base sm:text-lg" animateKey={text}>
        {text}
      </SpeechBubble>
    </div>
  )
}
