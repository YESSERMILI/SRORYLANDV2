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
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-6">
        <div className="w-12 h-12 border-2 border-t-primary border-white/10 rounded-full animate-spin glow-sm" />
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Fetching Question...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full p-6 lg:p-12 gap-8">
      
      {/* Quiz Control Bar */}
      <div className="flex items-center justify-between p-6 bg-slate-900/60 backdrop-blur-xl rounded-[2rem] border border-white/5 shadow-2xl">
        <Link href="/play" className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5">
          <ChevronLeft className="w-5 h-5 text-white/60" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-1 italic">Progress</span>
          <span className="text-xl font-black italic text-white leading-none">
            {currentQuestionIndex + 1} OF {QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-3 px-5 py-2 rounded-2xl font-black text-sm border transition-all shadow-xl",
          timeLeft < 5 ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-primary/10 text-primary border-primary/20 glow-sm"
        )}>
          <Clock className="w-4 h-4" />
          <span>{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8">
        {/* Question Surface */}
        <div className="bg-slate-900/40 border border-white/5 p-10 lg:p-20 rounded-[3rem] shadow-2xl text-center flex flex-col items-center justify-center min-h-[350px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
          
          <div className="px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20 mb-10 glow-sm">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{currentQ.category}</span>
          </div>
          
          <div className="max-w-3xl w-full">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-xs font-black text-white/30 uppercase tracking-[0.3em]">Unscramble the sequence:</p>
                <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-white drop-shadow-2xl">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-xs font-black text-white/30 uppercase tracking-[0.3em]">Complete the sequence:</p>
                <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-white drop-shadow-2xl">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-6">
                <p className="text-xs font-black text-white/30 uppercase tracking-[0.3em]">Identify the context:</p>
                <div className="text-7xl lg:text-9xl drop-shadow-2xl">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-2xl lg:text-4xl font-black italic uppercase tracking-tight leading-[1.1] text-white text-balance drop-shadow-2xl">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Answer Interaction Panel */}
        <div className="max-w-3xl mx-auto w-full space-y-8">
          {explanation && (
            <div className="p-6 bg-slate-900/80 backdrop-blur-xl rounded-[2rem] border border-white/10 flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 shadow-2xl">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0 border border-primary/20 glow-sm">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-white/80 leading-relaxed">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-20">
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
                      "p-7 text-left rounded-3xl font-black italic uppercase text-xs transition-all border-2 flex items-center justify-between group shadow-xl",
                      !isSelected && !showCorrect && "bg-slate-900/40 border-white/5 hover:border-primary/40 text-white/80 hover:scale-[1.02]",
                      showCorrect && "bg-emerald-500/20 border-emerald-500 text-emerald-400 glow-sm",
                      showWrong && "bg-red-500/20 border-red-500 text-red-400"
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
            <div className="flex flex-col gap-4 pb-20">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="Type your answer..."
                className="h-16 text-2xl font-black italic text-center rounded-[2rem] border-white/10 bg-slate-900/40 text-white focus:border-primary shadow-2xl uppercase glow-sm"
                autoFocus
              />
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-14 rounded-2xl text-xs font-black uppercase tracking-[0.2em] bg-primary text-black hover:scale-[1.02] transition-all shadow-2xl glow-md"
              >
                Submit Response <Send className="w-4 h-4 ml-3" />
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