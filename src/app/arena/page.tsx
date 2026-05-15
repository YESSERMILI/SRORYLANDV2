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
  
  const { addRewards } = useGameData();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<AdaptiveQuizQuestionGenerationOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(15);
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
    setTimeLeft(15);
    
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
      setScore(prev => prev + 250 + (timeLeft * 10));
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
    }, 3500);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-8">
        <div className="w-16 h-16 border-4 border-t-primary border-white/5 rounded-full animate-spin shadow-[0_0_40px_rgba(251,191,36,0.1)]" />
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">Loading Question...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 lg:p-12 gap-8 dark">
      
      {/* Header Info */}
      <div className="flex items-center justify-between p-4 bg-card/40 backdrop-blur-xl border border-white/5 rounded-3xl shadow-2xl">
        <Link href="/play" className="p-2 hover:bg-white/5 rounded-xl transition-all">
          <ChevronLeft className="w-6 h-6 text-white/40" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Question</span>
          <span className="text-lg font-black italic">
            {currentQuestionIndex + 1} / {QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-2xl font-black text-sm italic",
          timeLeft < 5 ? "bg-red-500/10 text-red-500" : "bg-primary/10 text-primary"
        )}>
          <Clock className="w-4 h-4" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8">
        {/* Question Area */}
        <div className="bg-card/40 backdrop-blur-xl border border-white/5 p-10 lg:p-16 rounded-[3rem] shadow-2xl text-center space-y-8 flex flex-col items-center justify-center min-h-[350px] relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 blur-[60px] rounded-full" />
          
          <div className="px-3 py-1 bg-white/5 rounded-full relative z-10">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">{currentQ.category}</span>
          </div>
          
          <div className="max-w-2xl w-full relative z-10">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Unscramble the word:</p>
                <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-primary">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Complete the word:</p>
                <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-primary">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">What is this?</p>
                <div className="text-7xl lg:text-8xl drop-shadow-2xl">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-2xl lg:text-4xl font-black italic uppercase tracking-tight leading-tight">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Interaction Console */}
        <div className="space-y-6">
          {explanation && (
            <div className="p-6 bg-primary/5 border border-primary/20 rounded-[2rem] flex items-start gap-4 animate-in slide-in-from-bottom-2 duration-500">
              <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-sm font-bold text-primary/80 leading-relaxed">{explanation}</p>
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
                      "p-6 text-left rounded-[2rem] font-black italic uppercase text-sm transition-all border flex items-center justify-between group",
                      !isSelected && !showCorrect && "bg-card/40 border-white/5 hover:border-primary/40 hover:bg-white/5",
                      showCorrect && "bg-emerald-500/10 border-emerald-500 text-emerald-500",
                      showWrong && "bg-red-500/10 border-red-500 text-red-500"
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
                  placeholder="Type your answer..."
                  className="h-20 text-3xl font-black italic text-center rounded-[2rem] border-white/10 bg-card/40 focus:border-primary/50 shadow-2xl uppercase"
                  autoFocus
                />
              </div>
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-16 rounded-2xl text-xs font-black uppercase italic tracking-widest bg-primary text-black"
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
    <SceneContainer className="bg-background">
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}