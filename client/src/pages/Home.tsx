import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ZodiacCard } from "@/components/ZodiacCard";
import { HoroscopeDetail } from "@/components/HoroscopeDetail";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StarField } from "@/components/StarField";
import { useToast } from "@/hooks/use-toast";

interface Rashifal {
  sign: string;
  description: string;
}

interface RashifalResponse {
  rashifals: Rashifal[];
}

const zodiacImages: Record<string, string> = {
  "मेष": "https://i.ibb.co/KFpJXPN/ic-sodiac-1.png",
  "बृष": "https://i.ibb.co/LC2HP7b/ic-sodiac-2.png",
  "मिथुन": "https://i.ibb.co/NK7540b/ic-sodiac-3.png",
  "कर्कट": "https://i.ibb.co/DRwKjmF/ic-sodiac-4.png",
  "सिंह": "https://i.ibb.co/zSk3KvD/ic-sodiac-5.png",
  "कन्या": "https://i.ibb.co/zrStJ3D/ic-sodiac-6.png",
  "तुला": "https://i.ibb.co/VJTv1pv/ic-sodiac-7.png",
  "बृश्चिक": "https://i.ibb.co/681DPCY/ic-sodiac-8.png",
  "धनु": "https://i.ibb.co/VLgQSbD/ic-sodiac-9.png",
  "मकर": "https://i.ibb.co/mNhMbfv/ic-sodiac-10.png",
  "कुम्भ": "https://i.ibb.co/f96J867/ic-sodiac-11.png",
  "मीन": "https://i.ibb.co/Lh3LjMC/ic-sodiac-12.png"
};

export default function Home() {
  const [selectedRashifal, setSelectedRashifal] = useState<Rashifal | null>(null);
  const { toast } = useToast();

  const { data, isLoading, error } = useQuery<RashifalResponse>({
    queryKey: ['/api/rashifal'],
  });

  if (error) {
    toast({
      title: "Error",
      description: "Could not fetch rashifal. Please try again later.",
      variant: "destructive",
    });
  }

  if (selectedRashifal) {
    return (
      <HoroscopeDetail
        sign={selectedRashifal.sign}
        description={selectedRashifal.description}
        imageUrl={zodiacImages[selectedRashifal.sign] || ""}
        onBack={() => setSelectedRashifal(null)}
      />
    );
  }

  return (
    <div className="min-h-screen cosmic-gradient relative overflow-hidden">
      <StarField />
      
      <div className="relative z-10">
        <header className="fixed top-0 left-0 right-0 z-50 glassmorphism border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 
              className="text-2xl font-bold cosmic-text-gradient"
              style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
            >
              राशिफल
            </h1>
            <ThemeToggle />
          </div>
        </header>

        <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <h2 
                className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4"
                style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                data-testid="text-hero-title"
              >
                आजको राशिफल
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover Your Daily Cosmic Guidance
              </p>
            </div>

            <div className="mb-8">
              <h3 
                className="text-2xl sm:text-3xl font-semibold text-center mb-8"
                style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
              >
                आफ्नो राशि छान्नुहोस्
              </h3>
            </div>

            {isLoading ? (
              <LoadingSkeleton />
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data?.rashifals?.map((rashifal, index) => (
                  <ZodiacCard
                    key={rashifal.sign}
                    sign={rashifal.sign}
                    imageUrl={zodiacImages[rashifal.sign] || ""}
                    onClick={() => setSelectedRashifal(rashifal)}
                    index={index}
                  />
                ))}
              </div>
            )}
          </div>
        </main>

        <footer className="relative z-10 py-8 text-center text-sm text-muted-foreground border-t border-white/10">
          <div className="space-y-2">
            <p>© 2025 Rashifal. Cosmic guidance for your journey.</p>
            <p className="text-xs">
              Developed with ✨ by <span className="font-semibold cosmic-text-gradient">Kshitiz</span>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
