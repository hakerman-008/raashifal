import { Card } from "@/components/ui/card";

interface ZodiacCardProps {
  sign: string;
  imageUrl: string;
  onClick: () => void;
  index: number;
}

export function ZodiacCard({ sign, imageUrl, onClick, index }: ZodiacCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-visible border-card-border transition-all duration-300 hover:scale-105 hover:shadow-xl hover-elevate active-elevate-2"
      onClick={onClick}
      data-testid={`card-zodiac-${index}`}
      style={{
        animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`,
      }}
    >
      <div className="flex flex-col items-center justify-center p-6 space-y-4">
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
          <img
            src={imageUrl}
            alt={sign}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <h3 className="text-2xl sm:text-3xl font-semibold text-center" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
          {sign}
        </h3>
      </div>
    </Card>
  );
}
