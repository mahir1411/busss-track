import { ReactNode } from "react";

interface StatusCardProps {
  label: string;
  children: ReactNode;
}

export function StatusCard({ label, children }: StatusCardProps) {
  return (
    <div className="dashboard-card">
      <p className="stat-label mb-2">{label}</p>
      {children}
    </div>
  );
}
