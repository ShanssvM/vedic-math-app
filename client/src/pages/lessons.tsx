import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Calculator, X, BarChart3, Check, Clock } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/lib/auth";
import { sutras } from "@/lib/sutras";
import { useEffect } from "react";

export default function Lessons() {
  const [, setLocation] = useLocation();

  const { data: user, isLoading } = useQuery({
    queryKey: ["/api/user"],
    queryFn: authApi.getCurrentUser,
  });

  // Redirect to welcome if not logged in
  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  const getSutraIcon = (index: number) => {
    const icons = [BookOpen, Calculator, X];
    const Icon = icons[index % icons.length];
    return Icon;
  };

  const getSutraIconBg = (index: number) => {
    const bgs = ["bg-primary/10", "bg-accent/10", "bg-primary/10"];
    return bgs[index % bgs.length];
  };

  const getSutraIconColor = (index: number) => {
    const colors = ["text-primary", "text-accent", "text-primary"];
    return colors[index % colors.length];
  };

  const getSutraButtonBg = (index: number) => {
    const bgs = ["bg-primary hover:bg-primary/90", "bg-accent hover:bg-accent/90", "bg-primary hover:bg-primary/90"];
    return bgs[index % bgs.length];
  };

  const getSutraButtonText = (index: number) => {
    const texts = ["text-primary-foreground", "text-accent-foreground", "text-primary-foreground"];
    return texts[index % texts.length];
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Welcome section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Welcome back, <span className="text-primary">{user.username}</span>!
            </h1>
            <p className="text-muted-foreground">Continue your journey through the sacred mathematics of ancient India.</p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center space-x-4">
            <Button
              onClick={() => setLocation("/results")}
              variant="secondary"
              className="flex items-center"
              data-testid="button-view-progress"
            >
              <BarChart3 className="mr-2" size={16} />
              View Progress
            </Button>
          </div>
        </div>
      </div>
      
      {/* Sutras grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {sutras.map((sutra, index) => {
          const Icon = getSutraIcon(index);
          return (
            <Card key={sutra.id} className="sutra-card hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 ${getSutraIconBg(index)} rounded-lg flex items-center justify-center mr-4`}>
                    <Icon className={getSutraIconColor(index)} size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{sutra.title}</h3>
                    <p className="text-sm text-muted-foreground">Sutra {index + 1}</p>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  {sutra.explanation}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="mr-1" size={16} />
                    <span>{sutra.questions.length} questions</span>
                  </div>
                  <Button 
                    onClick={() => setLocation(`/lesson/${sutra.id}`)}
                    className={`${getSutraButtonBg(index)} ${getSutraButtonText(index)} flex items-center`}
                    data-testid={`button-learn-${sutra.id}`}
                  >
                    <BookOpen className="mr-2" size={16} />
                    Learn & Quiz
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Study tips section */}
      <Card className="mt-12">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <Check className="text-accent mr-2" size={20} />
            Study Tips
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-primary" size={12} />
              </div>
              <p className="text-muted-foreground">Practice mental calculations daily to build speed and confidence</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-primary" size={12} />
              </div>
              <p className="text-muted-foreground">Start with simple problems and gradually increase complexity</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-primary" size={12} />
              </div>
              <p className="text-muted-foreground">Review each sutra's principles before attempting quizzes</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
