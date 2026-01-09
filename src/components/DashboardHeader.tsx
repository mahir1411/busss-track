import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
}

export function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <header className="bg-gradient-to-r from-primary/90 to-primary px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold text-primary-foreground">{title}</h1>
        <p className="text-primary-foreground/80 text-sm">{subtitle}</p>
      </div>
      <Button variant="role" size="sm" onClick={handleLogout}>
        <LogOut className="w-4 h-4 mr-2" />
        Logout
      </Button>
    </header>
  );
}
