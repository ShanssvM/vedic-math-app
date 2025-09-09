import { Button } from "@/components/ui/button";
import { Calculator, LogOut, BarChart3 } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { authApi, invalidateAuthQueries } from "@/lib/auth";
import { useLocation } from "wouter";

export default function NavigationHeader() {
  const [, setLocation] = useLocation();

  const { data: user } = useQuery({
    queryKey: ["/api/user"],
    queryFn: authApi.getCurrentUser,
  });

  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      invalidateAuthQueries();
      setLocation("/");
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Calculator className="text-primary-foreground" size={20} />
            </div>
            <h1 className="text-xl font-bold text-foreground">Vedic Math</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-muted-foreground">Welcome, {user.username}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLocation("/results")}
                  data-testid="button-view-progress"
                >
                  <BarChart3 size={16} className="mr-2" />
                  Progress
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  disabled={logoutMutation.isPending}
                  data-testid="button-logout"
                >
                  <LogOut size={16} className="mr-1" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={() => setLocation("/login")}
                  data-testid="button-signin"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => setLocation("/register")}
                  data-testid="button-signup"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
