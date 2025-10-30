import { Card } from "@/components/ui/card";

export function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <Card key={i} className="border-card-border animate-pulse">
          <div className="flex flex-col items-center justify-center p-6 space-y-4">
            <div className="w-28 h-28 sm:w-32 sm:h-32 bg-muted rounded-full" />
            <div className="w-20 h-8 bg-muted rounded" />
          </div>
        </Card>
      ))}
    </div>
  );
}
