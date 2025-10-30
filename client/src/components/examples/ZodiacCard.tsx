import { ZodiacCard } from '../ZodiacCard'

export default function ZodiacCardExample() {
  return (
    <div className="p-4 cosmic-gradient min-h-screen">
      <div className="max-w-sm">
        <ZodiacCard 
          sign="मेष" 
          imageUrl="https://i.ibb.co/KFpJXPN/ic-sodiac-1.png"
          onClick={() => console.log('Zodiac card clicked')}
          index={0}
        />
      </div>
    </div>
  )
}
