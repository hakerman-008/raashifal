import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface HoroscopeDetailProps {
  sign: string;
  description: string;
  imageUrl: string;
  onBack: () => void;
}

export function HoroscopeDetail({ sign, description, imageUrl, onBack }: HoroscopeDetailProps) {
  const { toast } = useToast();

  const handleShare = async () => {
    const shareText = `${sign} - ${description}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${sign} राशिफल`,
          text: shareText,
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(shareText);
      toast({
        title: "Copied to clipboard",
        description: "Horoscope has been copied to your clipboard.",
      });
    }
  };

  return (
    <div className="min-h-screen cosmic-gradient py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 hover-elevate"
          data-testid="button-back"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Signs
        </Button>

        <Card className="overflow-visible border-card-border glassmorphism">
          <div className="p-8 sm:p-12 space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <div className="w-48 h-48 sm:w-56 sm:h-56 flex-shrink-0">
                <img
                  src={imageUrl}
                  alt={sign}
                  className="w-full h-full object-contain"
                  data-testid="img-zodiac"
                />
              </div>
              
              <div className="flex-1 space-y-4 text-center sm:text-left">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {new Date().toLocaleDateString('ne-NP', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <h1 
                    className="text-4xl sm:text-5xl font-bold mb-4 cosmic-text-gradient"
                    style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
                    data-testid="text-zodiac-sign"
                  >
                    {sign}
                  </h1>
                </div>
                
                <p 
                  className="text-lg leading-relaxed"
                  style={{ fontFamily: "'Noto Sans Devanagari', sans-serif", lineHeight: "1.8" }}
                  data-testid="text-horoscope"
                >
                  {description}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button
                variant="outline"
                onClick={handleShare}
                className="hover-elevate"
                data-testid="button-share"
              >
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
