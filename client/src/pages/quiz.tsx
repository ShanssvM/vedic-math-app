import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { ArrowLeft, Clock, CheckCircle, BookOpen } from "lucide-react";
import { useLocation, useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { authApi, invalidateAuthQueries } from "@/lib/auth";
import { getSutraById, checkAnswer } from "@/lib/sutras";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { z } from "zod";

interface QuizParams {
  sutraId: string;
}

const createQuizSchema = (questionCount: number) => {
  const fields: Record<string, z.ZodString> = {};
  for (let i = 0; i < questionCount; i++) {
    fields[`question${i}`] = z.string().min(1, "This answer is required");
  }
  return z.object(fields);
};

export default function Quiz() {
  const params = useParams<QuizParams>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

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

  const form = useForm({
    resolver: sutra ? undefined : undefined, // We'll validate manually
    defaultValues: sutra ? Object.fromEntries(
      sutra.questions.map((_, index) => [`question${index}`, ""])
    ) : {},
  });

  const submitQuizMutation = useMutation({
    mutationFn: async (answers: Record<string, string>) => {
      if (!sutra) throw new Error("Sutra not found");
      
      let score = 0;
      const questionAnswers: Record<string, { question: string; userAnswer: string; correct: boolean; correctAnswer: string }> = {};
      
      sutra.questions.forEach((question, index) => {
        const userAnswer = answers[`question${index}`] || "";
        const isCorrect = checkAnswer(question.id, userAnswer);
        if (isCorrect) score++;
        
        questionAnswers[question.id] = {
          question: question.text,
          userAnswer,
          correct: isCorrect,
          correctAnswer: question.correctAnswer
        };
      });

      const response = await apiRequest("POST", `/api/quiz/${sutra.id}`, {
        score,
        totalQuestions: sutra.questions.length,
        answers: questionAnswers
      });
      
      return { score, totalQuestions: sutra.questions.length };
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["/api/scores"] });
      toast({
        title: "Quiz completed!",
        description: `You scored ${result.score} out of ${result.totalQuestions}`,
      });
      setLocation("/results");
    },
    onError: (error: any) => {
      toast({
        title: "Error submitting quiz",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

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

  const onSubmit = (data: Record<string, string>) => {
    submitQuizMutation.mutate(data);
  };

  const progressPercentage = ((currentQuestionIndex + 1) / sutra.questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Quiz header */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                onClick={() => setLocation("/lessons")}
                className="text-muted-foreground hover:text-foreground flex items-center"
                data-testid="button-back-to-lessons"
              >
                <ArrowLeft className="mr-2" size={16} />
                Back to Lessons
              </Button>
              <Button
                variant="ghost"
                onClick={() => setLocation(`/lesson/${params.sutraId}`)}
                className="text-muted-foreground hover:text-foreground flex items-center"
                data-testid="button-review-lesson"
              >
                <BookOpen className="mr-2" size={16} />
                Review Lesson
              </Button>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Clock size={16} />
              <span>No time limit</span>
            </div>
          </div>
          
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {sutra.title} Quiz
            </h1>
            <p className="text-muted-foreground">
              Test your understanding of "{sutra.description}"
            </p>
          </div>
          
          {/* Progress bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Progress</span>
              <span>Question {currentQuestionIndex + 1} of {sutra.questions.length}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="quiz-progress h-2 rounded-full transition-all duration-300" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Quiz form */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {sutra.questions.map((question, index) => (
            <Card key={question.id}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground font-medium text-sm">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-foreground mb-3">
                      {question.text}
                    </h3>
                    {question.hint && (
                      <p className="text-muted-foreground text-sm mb-4">
                        Hint: {question.hint}
                      </p>
                    )}
                    <FormField
                      control={form.control}
                      name={`question${index}`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input 
                              placeholder="Enter your answer"
                              data-testid={`input-question-${index}`}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {/* Submit section */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6">
            <div className="text-center">
              <Button 
                type="submit" 
                size="lg"
                disabled={submitQuizMutation.isPending}
                className="flex items-center mx-auto"
                data-testid="button-submit-quiz"
              >
                {submitQuizMutation.isPending ? (
                  "Submitting..."
                ) : (
                  <>
                    <CheckCircle className="mr-2" size={20} />
                    Submit Quiz
                  </>
                )}
              </Button>
              <p className="text-muted-foreground text-sm mt-3">
                Review your answers before submitting. You can take the quiz again anytime.
              </p>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
