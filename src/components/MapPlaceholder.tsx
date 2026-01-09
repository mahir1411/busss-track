import { MapPin } from "lucide-react";

export function MapPlaceholder() {
  return (
    <div className="relative w-full h-full min-h-[400px] bg-secondary rounded-xl overflow-hidden border border-border">
      {/* Map background pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      {/* Simulated roads */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 right-0 h-1 bg-muted-foreground/20 transform -rotate-12" />
        <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-muted-foreground/30" />
        <div className="absolute top-3/4 left-0 right-0 h-1 bg-muted-foreground/20 transform rotate-6" />
        <div className="absolute top-0 bottom-0 left-1/4 w-1 bg-muted-foreground/20 transform -rotate-6" />
        <div className="absolute top-0 bottom-0 left-1/2 w-1.5 bg-muted-foreground/30" />
        <div className="absolute top-0 bottom-0 left-3/4 w-1 bg-muted-foreground/20 transform rotate-3" />
      </div>

      {/* Bus marker */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
            <MapPin className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-primary rotate-45" />
        </div>
      </div>

      {/* Zoom controls */}
      <div className="absolute top-4 left-4 flex flex-col gap-1">
        <button className="w-8 h-8 bg-card border border-border rounded flex items-center justify-center text-foreground hover:bg-muted transition-colors">
          +
        </button>
        <button className="w-8 h-8 bg-card border border-border rounded flex items-center justify-center text-foreground hover:bg-muted transition-colors">
          −
        </button>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-2 right-2 text-xs text-muted-foreground bg-card/80 px-2 py-1 rounded">
        🗺️ Map View
      </div>
    </div>
  );
}
