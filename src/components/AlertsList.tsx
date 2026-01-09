interface Alert {
  id: string;
  type: "success" | "info" | "warning";
  message: string;
}

interface AlertsListProps {
  alerts: Alert[];
}

export function AlertsList({ alerts }: AlertsListProps) {
  const getIcon = (type: Alert["type"]) => {
    switch (type) {
      case "success":
        return "🟢";
      case "warning":
        return "📍";
      case "info":
      default:
        return "ℹ️";
    }
  };

  return (
    <div className="dashboard-card">
      <h3 className="font-semibold text-foreground mb-3">Alerts</h3>
      <div className="space-y-2">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex items-center gap-2 text-sm">
            <span>{getIcon(alert.type)}</span>
            <span className="text-muted-foreground">{alert.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
