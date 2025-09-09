import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator, Infinity, Brain, Zap, TrendingUp, UserPlus, LogIn } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/lib/auth";
import { useEffect } from "react";

export default function Welcome() {
  const [, setLocation] = useLocation();

  const { data: user } = useQuery({
    queryKey: ["/api/user"],
    queryFn: authApi.getCurrentUser,
  });

  // Redirect to lessons if already logged in
  useEffect(() => {
    if (user) {
      setLocation("/lessons");
    }
  }, [user, setLocation]);

  if (user) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero section */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 sm:p-12 mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
              <Infinity className="text-primary-foreground" size={32} />
            </div>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-4">
            Master <span className="text-primary">Vedic Mathematics</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover the ancient Indian system of mathematics that makes calculations faster, easier, and more intuitive than conventional methods.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setLocation("/login")}
              size="lg"
              className="flex items-center"
              data-testid="button-signin-hero"
            >
              <LogIn className="mr-2" size={20} />
              Sign In
            </Button>
            <Button
              onClick={() => setLocation("/register")}
              variant="secondary"
              size="lg"
              className="flex items-center"
              data-testid="button-create-account"
            >
              <UserPlus className="mr-2" size={20} />
              Create Account
            </Button>
          </div>
        </div>
        
        {/* Features showcase */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Brain className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2">16 Sacred Sutras</h3>
              <p className="text-muted-foreground">Learn the fundamental principles that form the foundation of Vedic mathematics.</p>
            </CardContent>
          </Card>
          
          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Zap className="text-accent" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground">Perform complex calculations in seconds using ancient mental math techniques.</p>
            </CardContent>
          </Card>
          
          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Track Progress</h3>
              <p className="text-muted-foreground">Monitor your mastery with interactive quizzes and detailed score tracking.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
