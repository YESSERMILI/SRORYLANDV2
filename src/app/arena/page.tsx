"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Terminal, Zap, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";

const QUESTION_LIMIT = 5;

function ArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "practice";
  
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

  const handleAnswer = async (answer: string) => {
    if (selectedAnswer !== null || isCorrect !== null || loading) return;
    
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
        userAnswer: answer || "TIME_OUT",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`Target: "${currentQ.correctAnswer}"`);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        addRewards({ xp: score + 500, coins: Math.floor(score / 2) });
        router.push(`/results?score=${score}&mode=${mode}`);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 4000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-950">
        <div className="w-20 h-20 bg-primary animate-spin" />
        <p className="mt-8 text-impact text-2xl text-primary animate-pulse">INIT_LINK...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      
      {/* ARENA HEADER */}
      <div className="p-6 md:p-8 flex items-center justify-between bg-slate-950 border-b-4 border-primary/20 sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-12 h-12 bg-white/5 border-2 border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col">
            <span className="text-technical text-primary">Session_{currentQuestionIndex + 1}/5</span>
            <h1 className="text-3xl font-black uppercase text-white">ARENA</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
           <div className="hidden md:flex flex-col items-end">
              <span className="text-technical">Yield</span>
              <span className="text-3xl font-black text-white leading-none">{score}</span>
           </div>
           <div className={cn(
             "flex items-center gap-4 px-8 py-4 bg-black border-2 transition-all font-mono text-3xl",
             timeLeft < 5 ? "text-secondary border-secondary animate-pulse" : "text-primary border-primary"
           )}>
             <Clock className="w-6 h-6" />
             <span className="font-black">{timeLeft}S</span>
           </div>
        </div>
      </div>

      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-12 flex flex-col gap-12">
        
        {/* QUESTION TERMINAL */}
        <div className="solaris-card p-12 md:p-24 relative overflow-hidden bg-slate-950 border-primary/20">
          <div className="absolute top-8 left-8 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-technical text-primary">{currentQ.type}</span>
          </div>

          <div className="w-full text-center space-y-12">
             {currentQ.type === 'word-scramble' ? (
                <div className="space-y-6">
                  <p className="text-technical">Unscramble_System_Node</p>
                  <h2 className="text-7xl md:text-[10rem] font-black uppercase text-primary tracking-tighter leading-none italic">
                    {currentQ.scrambled}
                  </h2>
                </div>
             ) : currentQ.type === 'missing-letters' ? (
                <div className="space-y-6">
                  <p className="text-technical">Fill_Neural_Gap</p>
                  <h2 className="text-7xl md:text-[10rem] font-black uppercase text-primary tracking-[0.1em] leading-none">
                    {currentQ.display}
                  </h2>
                </div>
             ) : currentQ.type === 'emoji-clue' ? (
                <div className="space-y-10">
                  <p className="text-technical">Visual_Decrypt</p>
                  <div className="text-[8rem] md:text-[12rem] animate-float">
                    {currentQ.question}
                  </div>
                </div>
             ) : (
                <h2 className="text-5xl md:text-8xl font-black uppercase text-white leading-[0.9] tracking-tighter italic">
                  {currentQ.question}
                </h2>
             )}
          </div>
        </div>

        {/* FEEDBACK */}
        <div className="min-h-[120px]">
          {explanation && (
            <div className="bg-primary p-8 shadow-[8px_8px_0px_rgba(255,255,255,0.05)] flex items-start gap-6 animate-in slide-in-from-bottom-8 duration-500">
              <Lightbulb className="w-10 h-10 text-black shrink-0" />
              <div>
                <p className="text-technical text-black/60 mb-1">Analysis_Link</p>
                <p className="text-2xl font-black text-black uppercase leading-tight italic">{explanation}</p>
              </div>
            </div>
          )}
        </div>

        {/* INPUTS */}
        <div className="space-y-8">
          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      "p-12 text-left transition-all border-4 font-black uppercase text-3xl tracking-tighter flex items-center justify-between",
                      !isSelected && !showCorrect && "bg-slate-900 border-white/10 hover:border-primary hover:bg-slate-800",
                      showCorrect && "bg-primary text-black border-primary shadow-[8px_8px_0px_rgba(255,255,255,0.1)] scale-[1.02]",
                      showWrong && "bg-secondary border-secondary text-white shadow-[8px_8px_0px_rgba(255,255,255,0.1)]"
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect && <CheckCircle2 className="w-10 h-10" />}
                    {showWrong && <XCircle className="w-10 h-10" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="INPUT_LINK..."
                className="h-24 text-6xl text-center bg-black border-4 border-white/10 text-white focus:border-primary font-black uppercase italic tracking-tighter"
                autoFocus
              />
              <button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-20 w-full bg-primary text-black font-black uppercase text-2xl tracking-widest hover:opacity-90 disabled:opacity-30 transition-all shadow-[8px_8px_0px_rgba(255,255,255,0.05)]"
              >
                SUBMIT_LINK
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="h-20" /> {/* Spacer */}
    </div>
  );
}

export default function ArenaPage() {
  return (
    <SceneContainer>
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}
