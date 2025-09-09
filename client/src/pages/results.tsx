import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Percent, Book, BookOpen, Calculator, X, RotateCcw } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/lib/auth";
import { sutras } from "@/lib/sutras";
import { type QuizScore } from "@shared/schema";
import { useEffect } from "react";

export default function Results() {
  const [, setLocation] = useLocation();

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/user"],
    queryFn: authApi.getCurrentUser,
  });

  const { data: scores = [], isLoading: scoresLoading } = useQuery({
    queryKey: ["/api/scores"],
    queryFn: async (): Promise<QuizScore[]> => {
      const response = await fetch("/api/scores", { credentials: "include" });
      if (!response.ok) throw new Error("Failed to fetch scores");
      return response.json();
    },
    enabled: !!user,
  });

  // Redirect if not logged in
  useEffect(() => {
    if (!userLoading && !user) {
      setLocation("/");
    }
  }, [user, userLoading, setLocation]);

  if (userLoading || scoresLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your progress...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  // Calculate overall stats
  const totalCorrect = scores.reduce((sum, score) => sum + score.score, 0);
  const totalQuestions = scores.reduce((sum, score) => sum + score.totalQuestions, 0);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const completedSutras = new Set(scores.map(score => score.sutraId)).size;

  // Get latest score for each sutra
  const latestScores = new Map<string, QuizScore>();
  scores.forEach(score => {
    const existing = latestScores.get(score.sutraId);
    if (!existing || new Date(score.completedAt!) > new Date(existing.completedAt!)) {
      latestScores.set(score.sutraId, score);
    }
  });

  const getSutraIcon = (sutraId: string) => {
    const icons: Record<string, any> = {
      ekadhikena: BookOpen,
      nikhilam: Calculator,
      urdhva: X
    };
    return icons[sutraId] || BookOpen;
  };

  const getSutraIconBg = (sutraId: string) => {
    const bgs: Record<string, string> = {
      ekadhikena: "bg-primary/10",
      nikhilam: "bg-accent/10", 
      urdhva: "bg-primary/10"
    };
    return bgs[sutraId] || "bg-primary/10";
  };

  const getSutraIconColor = (sutraId: string) => {
    const colors: Record<string, string> = {
      ekadhikena: "text-primary",
      nikhilam: "text-accent",
      urdhva: "text-primary"
    };
    return colors[sutraId] || "text-primary";
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Your Progress</h1>
        <p className="text-muted-foreground">Track your mastery of Vedic Mathematics</p>
      </div>
      
      {/* Overall stats */}
      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Trophy className="text-primary" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-foreground" data-testid="stat-total-score">{totalCorrect}</h3>
            <p className="text-muted-foreground text-sm">Total Correct</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Percent className="text-accent" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-foreground" data-testid="stat-accuracy">{accuracy}%</h3>
            <p className="text-muted-foreground text-sm">Accuracy Rate</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Book className="text-primary" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-foreground" data-testid="stat-completed-sutras">{completedSutras}</h3>
            <p className="text-muted-foreground text-sm">Sutras Completed</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Detailed results */}
      <div className="space-y-6">
        {sutras.map((sutra) => {
          const score = latestScores.get(sutra.id);
          const percentage = score ? Math.round((score.score / score.totalQuestions) * 100) : 0;
          const Icon = getSutraIcon(sutra.id);
          
          return (
            <Card key={sutra.id} data-testid={`result-card-${sutra.id}`}>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div className="flex items-center space-x-3 mb-3 sm:mb-0">
                    <div className={`w-10 h-10 ${getSutraIconBg(sutra.id)} rounded-lg flex items-center justify-center`}>
                      <Icon className={getSutraIconColor(sutra.id)} size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{sutra.title}</h3>
                      <p className="text-sm text-muted-foreground">{sutra.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <p className="text-lg font-bold text-foreground" data-testid={`score-${sutra.id}`}>
                        {score ? `${score.score}/${score.totalQuestions}` : "0/0"}
                      </p>
                      <p className="text-xs text-muted-foreground">Score</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        onClick={() => setLocation(`/lesson/${sutra.id}`)}
                        variant="outline"
                        size="sm"
                        data-testid={`button-review-${sutra.id}`}
                      >
                        Review
                      </Button>
                      <Button 
                        onClick={() => setLocation(`/quiz/${sutra.id}`)}
                        variant="secondary"
                        size="sm"
                        data-testid={`button-retake-${sutra.id}`}
                      >
                        {score ? "Retake" : "Start"}
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="quiz-progress h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${percentage}%` }}
                    data-testid={`progress-${sutra.id}`}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>
                    {percentage === 100 ? "Perfect score!" : 
                     percentage >= 80 ? "Excellent work!" :
                     percentage >= 60 ? "Good progress!" :
                     percentage > 0 ? "Room for improvement" :
                     "Not attempted yet"}
                  </span>
                  <span className={getScoreColor(percentage)}>{percentage}%</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <Button 
          onClick={() => setLocation("/lessons")}
          size="lg"
          className="flex items-center justify-center"
          data-testid="button-continue-learning"
        >
          <Book className="mr-2" size={20} />
          Continue Learning
        </Button>
        <Button 
          onClick={() => window.location.reload()}
          variant="secondary"
          size="lg"
          className="flex items-center justify-center"
          data-testid="button-refresh"
        >
          <RotateCcw className="mr-2" size={20} />
          Refresh Progress
        </Button>
      </div>
    </div>
  );
}
