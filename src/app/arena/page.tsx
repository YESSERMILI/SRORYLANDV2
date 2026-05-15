"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const QUESTION_LIMIT = 5;

function ArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "casual";
  
  const { addRewards, recordTournamentScore } = useGameData();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<AdaptiveQuizQuestionGenerationOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(12);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [wordInput, setWordInput] = useState("");
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setExplanation(null);
    setSelectedAnswer(null);
    setWordInput("");
    setIsCorrect(null);
    setTimeLeft(12);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: 'medium',
        previousQuestions: questions.map(q => q.question),
        mode: mode as any
      });
      setQuestions(prev => [...prev, res]);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching question:", err);
    }
  }, [questions, mode]);

  useEffect(() => {
    fetchQuestion();
  }, []);

  useEffect(() => {
    if (loading || selectedAnswer || isCorrect !== null) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, selectedAnswer, isCorrect]);

  useEffect(() => {
    if (timeLeft === 0 && !selectedAnswer && !loading && isCorrect === null) {
      handleAnswer("");
    }
  }, [timeLeft]);

  const handleAnswer = async (answer: string) => {
    if (selectedAnswer || isCorrect !== null || loading) return;
    
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    const normalizedUser = answer.trim().toUpperCase();
    const normalizedCorrect = currentQ.correctAnswer.trim().toUpperCase();
    const correct = normalizedUser === normalizedCorrect;
    
    setSelectedAnswer(answer);
    setIsCorrect(correct);
    
    if (correct) {
      setScore(prev => prev + 250 + (timeLeft * 20));
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "Time Expired",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`The correct answer was "${currentQ.correctAnswer}".`);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        addRewards({
           xp: score + 500,
           coins: Math.floor(score / 2),
        });
        router.push(`/results?score=${score}&mode=${mode}`);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 4000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-6">
        <div className="w-12 h-12 border-4 border-t-primary border-slate-200 rounded-full animate-spin" />
        <p className="text-sm font-bold text-slate-500">Loading Question...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 lg:p-12 gap-8">
      
      {/* Header Info */}
      <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <Link href="/play" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6 text-slate-400" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Question</span>
          <span className="text-lg font-bold">
            {currentQuestionIndex + 1} of {QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-4 py-1.5 rounded-full font-bold text-sm",
          timeLeft < 5 ? "bg-red-50 text-red-500" : "bg-blue-50 text-blue-500"
        )}>
          <Clock className="w-4 h-4" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8">
        {/* Question Area */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 lg:p-16 rounded-[2.5rem] shadow-sm text-center space-y-8 flex flex-col items-center justify-center min-h-[350px]">
          <div className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{currentQ.category}</span>
          </div>
          
          <div className="max-w-2xl w-full">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-4">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Unscramble the word:</p>
                <h2 className="text-5xl lg:text-7xl font-extrabold tracking-tighter text-primary">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-4">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Complete the word:</p>
                <h2 className="text-5xl lg:text-7xl font-extrabold tracking-tighter text-primary">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-4">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">What is this?</p>
                <div className="text-7xl lg:text-8xl">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Interaction Console */}
        <div className="space-y-6">
          {explanation && (
            <div className="p-5 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-2xl flex items-start gap-4 animate-in slide-in-from-bottom-2">
              <Lightbulb className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <p className="text-sm font-medium text-blue-900 dark:text-blue-200">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
              {currentQ.options?.map((option, i) => {
                const isSelected = selectedAnswer === option;
                const showCorrect = isCorrect !== null && option.toUpperCase() === currentQ.correctAnswer.toUpperCase();
                const showWrong = isSelected && isCorrect === false;
                
                return (
                  <button 
                    key={i}
                    onClick={() => handleAnswer(option)}
                    disabled={isCorrect !== null}
                    className={cn(
                      "p-6 text-left rounded-2xl font-bold text-lg transition-all border flex items-center justify-between group",
                      !isSelected && !showCorrect && "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-primary hover:bg-slate-50",
                      showCorrect && "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500 text-emerald-700 dark:text-emerald-400",
                      showWrong && "bg-red-50 dark:bg-red-900/20 border-red-500 text-red-700 dark:text-red-400"
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect && <CheckCircle2 className="w-5 h-5" />}
                    {showWrong && <XCircle className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-4 pb-12">
              <div className="relative">
                <Input 
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                  disabled={isCorrect !== null}
                  placeholder="Type your answer here..."
                  className="h-20 text-3xl font-bold text-center rounded-2xl border-2 focus:border-primary bg-white dark:bg-slate-900 shadow-sm"
                  autoFocus
                />
              </div>
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-14 rounded-xl text-lg font-bold"
              >
                Submit Answer <Send className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ArenaPage() {
  return (
    <SceneContainer className="bg-slate-50 dark:bg-slate-950">
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}
