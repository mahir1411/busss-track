import { DashboardHeader } from "@/components/DashboardHeader";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { StatusCard } from "@/components/StatusCard";
import { AlertsList } from "@/components/AlertsList";

export function StudentDashboard() {
  const alerts = [
    { id: "1", type: "success" as const, message: "Bus is on time" },
    { id: "2", type: "warning" as const, message: "Last stop crossed" },
  ];
  

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        title="Student Dashboard"
        subtitle="Track your bus in real time"
      />

      <div className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Left Panel */}
        <div className="w-full lg:w-80 space-y-4">
          <StatusCard label="Estimated Arrival">
            <p className="stat-value">6 min</p>
            <p className="text-xs text-muted-foreground mt-1">Updated just now</p>
          </StatusCard>

          <StatusCard label="Bus Status">
            <span className="status-badge status-badge-success">Running</span>
          </StatusCard>

          <StatusCard label="Route">
            <p className="text-lg font-semibold text-foreground">Campus – City Center</p>
            <p className="text-sm text-muted-foreground">Bus No: ST-12</p>
          </StatusCard>

          <AlertsList alerts={alerts} />
        </div>

        {/* Map */}
        <div className="flex-1">
          <MapPlaceholder />
        </div>
      </div>
    </div>
  );
}
