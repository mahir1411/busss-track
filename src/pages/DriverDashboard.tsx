import { DashboardHeader } from "@/components/DashboardHeader";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { StatusCard } from "@/components/StatusCard";
import { Button } from "@/components/ui/button";
import { Play, Pause, Square } from "lucide-react";

export function DriverDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        title="Driver Dashboard"
        subtitle="Manage your trip safely and efficiently"
      />

      <div className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Left Panel */}
        <div className="w-full lg:w-80 space-y-4">
          <StatusCard label="Trip Status">
            <p className="text-2xl font-bold text-warning">Not Started</p>
          </StatusCard>

          <StatusCard label="Students On Board">
            <p className="stat-value text-foreground">28</p>
          </StatusCard>

          <StatusCard label="Next Stop">
            <p className="text-lg font-semibold text-foreground">Sector 12</p>
          </StatusCard>

          <div className="flex gap-3">
            <Button variant="success" size="lg" className="flex-1">
              <Play className="w-5 h-5" />
              Start Trip
            </Button>
            <Button variant="warning" size="lg" className="flex-1">
              <Pause className="w-5 h-5" />
              Pause
            </Button>
          </div>

          <Button variant="secondary" size="lg" className="w-full">
            <Square className="w-5 h-5" />
            End Trip
          </Button>
        </div>

        {/* Map */}
        <div className="flex-1">
          <MapPlaceholder />
        </div>
      </div>
    </div>
  );
}
