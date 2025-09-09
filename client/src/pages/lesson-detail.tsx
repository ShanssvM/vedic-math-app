import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Lightbulb, CheckCircle, PlayCircle } from "lucide-react";
import { useLocation, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/lib/auth";
import { getSutraById } from "@/lib/sutras";
import { useEffect } from "react";

interface LessonParams {
  sutraId: string;
}

export default function LessonDetail() {
  const params = useParams<LessonParams>();
  const [, setLocation] = useLocation();

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["/api/user"],
    queryFn: authApi.getCurrentUser,
  });

  const sutra = getSutraById(params.sutraId!);

  // Redirect if not logged in or invalid sutra
  useEffect(() => {
    if (!userLoading && !user) {
      setLocation("/");
    } else if (!sutra) {
      setLocation("/lessons");
    }
  }, [user, userLoading, sutra, setLocation]);

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || !sutra) {
    return null; // Will redirect
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={() => setLocation("/lessons")}
              className="text-muted-foreground hover:text-foreground flex items-center"
              data-testid="button-back-to-lessons"
            >
              <ArrowLeft className="mr-2" size={16} />
              Back to Lessons
            </Button>
          </div>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {sutra.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              "{sutra.description}"
            </p>
            <p className="text-muted-foreground">
              {sutra.explanation}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Overview */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center">
            <BookOpen className="mr-2 text-primary" size={20} />
            Overview
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {sutra.teaching.overview}
          </p>
        </CardContent>
      </Card>

      {/* Steps */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center">
            <CheckCircle className="mr-2 text-primary" size={20} />
            Step-by-Step Method
          </h2>
          <div className="space-y-4">
            {sutra.teaching.steps.map((step, index) => (
              <div key={step.id} className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground font-medium text-sm">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground mb-2">{step.content}</p>
                  {step.formula && (
                    <div className="bg-accent/10 rounded-lg p-3">
                      <p className="text-sm font-mono text-accent-foreground">
                        <strong>Formula:</strong> {step.formula}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Examples */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center">
            <PlayCircle className="mr-2 text-accent" size={20} />
            Worked Examples
          </h2>
          <div className="space-y-6">
            {sutra.teaching.examples.map((example, index) => (
              <div key={example.id} className="border-l-4 border-accent pl-6">
                <h3 className="font-medium text-foreground mb-3 text-lg">
                  Example {index + 1}: {example.problem}
                </h3>
                <div className="space-y-2 mb-4">
                  {example.solution.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-accent text-xs font-medium">{stepIndex + 1}</span>
                      </div>
                      <p className="text-muted-foreground">{step}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-primary/10 rounded-lg p-4">
                  <p className="text-primary font-semibold">
                    <strong>Answer:</strong> {example.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tips */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center">
            <Lightbulb className="mr-2 text-accent" size={20} />
            Study Tips
          </h2>
          <div className="space-y-3">
            {sutra.teaching.tips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Lightbulb className="text-accent" size={12} />
                </div>
                <p className="text-muted-foreground">{tip}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Take Quiz Section */}
      <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6 text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">Ready to Test Your Knowledge?</h3>
        <p className="text-muted-foreground mb-4">
          Now that you've learned the {sutra.title} method, take the quiz to test your understanding!
        </p>
        <Button 
          onClick={() => setLocation(`/quiz/${sutra.id}`)}
          size="lg"
          className="flex items-center mx-auto"
          data-testid="button-take-quiz"
        >
          <BookOpen className="mr-2" size={20} />
          Take Quiz ({sutra.questions.length} questions)
        </Button>
      </div>
    </div>
  );
}