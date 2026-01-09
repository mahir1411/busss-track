import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { StudentDashboard } from "./StudentDashboard";
import { ParentDashboard } from "./ParentDashboard";
import { DriverDashboard } from "./DriverDashboard";
import { supabase } from "@/integrations/supabase/client";

type Role = "student" | "parent" | "driver";

export function Dashboard() {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session?.user) {
        navigate("/");
        return;
      }

      // Fetch user profile to get role
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("user_id", session.user.id)
        .single();

      if (profile?.role) {
        setUserRole(profile.role as Role);
      } else {
        setUserRole("student");
      }
      setLoading(false);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  switch (userRole) {
    case "parent":
      return <ParentDashboard />;
    case "driver":
      return <DriverDashboard />;
    default:
      return <StudentDashboard />;
  }
}
