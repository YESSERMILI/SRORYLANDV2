"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Send, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
        userAnswer: answer || "Timeout",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`Target confirmed: "${currentQ.correctAnswer}" was the required data.`);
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
        <div className="w-12 h-12 border-2 border-t-primary border-white/5 animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Decrypting Next Challenge...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full p-6 lg:p-12 gap-6">
      
      {/* Terminal Interface Header */}
      <div className="modular-border bg-slate-950 p-4 lg:p-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/play" className="text-white/20 hover:text-white transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase tracking-widest text-primary italic">Node Activity</span>
            <span className="text-lg font-black italic text-white uppercase tracking-tighter">Challenge {currentQuestionIndex + 1} of {QUESTION_LIMIT}</span>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-4 px-6 py-2 border rounded-full font-black text-xs transition-all",
          timeLeft < 5 ? "border-red-500 text-red-500 bg-red-500/10" : "border-primary/20 text-primary bg-primary/5"
        )}>
          <Clock className="w-4 h-4" />
          <span>{timeLeft}S REMAINING</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        {/* Core Question Terminal */}
        <div className="modular-border bg-slate-950/60 p-12 lg:p-24 flex flex-col items-center justify-center text-center relative overflow-hidden flex-1 min-h-[400px]">
          <div className="absolute top-4 left-4 flex gap-2">
             <Cpu className="w-4 h-4 text-white/10" />
             <span className="text-[8px] font-bold text-white/10 uppercase tracking-[0.3em]">Module::{currentQ.type}</span>
          </div>
          
          <div className="px-4 py-1 border border-primary/20 rounded-full mb-10 bg-primary/5">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary italic">{currentQ.category}</span>
          </div>
          
          <div className="max-w-3xl w-full">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Decipher string</p>
                <h2 className="text-4xl lg:text-8xl font-black italic uppercase tracking-tighter text-white glow-text-primary">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Repair data sequence</p>
                <h2 className="text-4xl lg:text-8xl font-black italic uppercase tracking-tighter text-white glow-text-primary">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-6">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Visual pattern recognition</p>
                <div className="text-7xl lg:text-9xl">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-2xl lg:text-5xl font-black italic uppercase tracking-tight leading-tight text-white text-balance glow-text-primary">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Action Panel */}
        <div className="max-w-4xl mx-auto w-full space-y-6 pb-24 lg:pb-0">
          {explanation && (
            <div className="modular-border bg-slate-900/80 p-6 flex items-start gap-5 animate-in slide-in-from-bottom-2">
              <div className="w-10 h-10 border border-secondary/40 flex items-center justify-center shrink-0 bg-secondary/5">
                <Lightbulb className="w-5 h-5 text-secondary" />
              </div>
              <p className="text-sm font-medium text-white/70 leading-relaxed">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      "p-6 text-left modular-border font-black italic uppercase text-[10px] transition-all group flex items-center justify-between",
                      !isSelected && !showCorrect && "bg-slate-950/40 hover:bg-white/5 text-white/40 hover:text-white",
                      showCorrect && "bg-emerald-500/10 border-emerald-500 text-emerald-400",
                      showWrong && "bg-red-500/10 border-red-500 text-red-400"
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect && <CheckCircle2 className="w-4 h-4" />}
                    {showWrong && <XCircle className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="Enter command..."
                className="h-16 text-2xl font-black italic text-center rounded-none border-white/10 bg-slate-950 text-white focus:border-primary uppercase glow-text-primary"
                autoFocus
              />
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-14 rounded-none text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-white hover:scale-[1.01] transition-all"
              >
                SUBMIT_DATA_LINK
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
