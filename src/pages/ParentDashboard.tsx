import { DashboardHeader } from "@/components/DashboardHeader";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { StatusCard } from "@/components/StatusCard";
import { AlertsList } from "@/components/AlertsList";
import { Button } from "@/components/ui/button";
import { Phone, Bus, Home } from "lucide-react";

export function ParentDashboard() {
  const alerts = [
    { id: "1", type: "success" as const, message: "Bus is on time" },
    { id: "2", type: "warning" as const, message: "Child boarded successfully" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        title="Parent Dashboard"
        subtitle="Track your child's journey safely"
      />

      <div className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Left Panel */}
        <div className="w-full lg:w-80 space-y-4">
          <StatusCard label="Child Status">
            <p className="text-2xl font-bold text-success">On Bus</p>
          </StatusCard>

          <div className="dashboard-card">
            <h3 className="stat-label mb-3">Today's Schedule</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <Bus className="w-4 h-4 text-warning" />
                <span>Pickup:</span>
                <span className="font-semibold">7:45 AM</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Home className="w-4 h-4 text-destructive" />
                <span>Drop:</span>
                <span className="font-semibold">3:10 PM</span>
              </div>
            </div>
          </div>

          <AlertsList alerts={alerts} />

          <Button variant="emergency" size="lg" className="w-full">
            <Phone className="w-5 h-5" />
            Emergency Contact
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
