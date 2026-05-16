"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Cpu, Terminal } from "lucide-react";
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
  }, [timeLeft, selectedAnswer, loading, isCorrect]);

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
        userAnswer: answer || "Timeout",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`System response: The correct data sequence was "${currentQ.correctAnswer}".`);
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
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-10">
        <div className="w-16 h-16 modular-border bg-slate-900 flex items-center justify-center animate-pulse border-secondary/40">
           <Cpu className="w-8 h-8 text-secondary" />
        </div>
        <div className="space-y-3 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-secondary italic">ESTABLISHING_LINK...</p>
          <p className="text-[7px] font-bold text-white/20 uppercase tracking-widest">Accessing Secure Node_0XF2</p>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-4 lg:p-10 gap-8">
      
      {/* HUD Header */}
      <div className="modular-border bg-slate-900/80 p-6 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-10 h-10 modular-border flex items-center justify-center text-white/20 hover:text-secondary transition-all">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex flex-col leading-tight">
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-secondary italic">SESSION_LOG</span>
            <span className="text-xl font-black italic text-white uppercase tracking-tighter">DATA NODE {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-4 px-6 py-2.5 border font-black text-xs transition-all italic modular-border",
          timeLeft < 5 ? "border-destructive text-destructive bg-destructive/10" : "border-secondary/40 text-secondary bg-secondary/5"
        )}>
          <Clock className="w-4 h-4" />
          <span>{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8">
        {/* Module Terminal */}
        <div className="modular-border bg-slate-900/40 p-12 lg:p-24 flex flex-col items-center justify-center text-center relative overflow-hidden flex-1 min-h-[400px]">
          <div className="absolute top-6 left-6 flex gap-3 items-center">
             <Terminal className="w-4 h-4 text-secondary/40" />
             <span className="text-[8px] font-bold text-white/30 uppercase tracking-[0.4em]">MODULE::{currentQ.type}</span>
          </div>
          
          <div className="px-5 py-1.5 modular-border border-secondary/30 bg-secondary/5 mb-10">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-secondary italic">{currentQ.category}</span>
          </div>
          
          <div className="max-w-3xl w-full">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.5em]">Decipher Data Stream</p>
                <h2 className="text-6xl lg:text-9xl font-black italic uppercase tracking-tighter text-white glow-text-secondary">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.5em]">Repair Sequence</p>
                <h2 className="text-6xl lg:text-9xl font-black italic uppercase tracking-tighter text-white glow-text-secondary">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-6">
                <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.5em]">Visual Identifier</p>
                <div className="text-7xl lg:text-9xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-2xl lg:text-5xl font-black italic uppercase tracking-tight leading-tight text-white text-balance glow-text-secondary">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Action Interface */}
        <div className="max-w-3xl mx-auto w-full space-y-6 pb-24 lg:pb-0">
          {explanation && (
            <div className="modular-border bg-slate-900/90 p-6 flex items-start gap-6 animate-in slide-in-from-bottom-4 border-secondary/20 shadow-2xl">
              <Lightbulb className="w-5 h-5 text-secondary shrink-0 mt-1" />
              <div className="space-y-1">
                <p className="text-[8px] font-black uppercase tracking-widest text-secondary/60 italic">PERSONALIZED_EXPLANATION</p>
                <p className="text-sm font-medium text-white/90 leading-relaxed uppercase italic">{explanation}</p>
              </div>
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
                      "p-6 text-left modular-border font-black italic uppercase text-xs transition-all group flex items-center justify-between",
                      !isSelected && !showCorrect && "bg-slate-950/60 hover:bg-white/5 text-white/40 hover:text-white border-white/5",
                      showCorrect && "bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]",
                      showWrong && "bg-destructive/10 border-destructive text-destructive shadow-[0_0_20px_rgba(239,68,68,0.2)]"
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
            <div className="flex flex-col gap-4">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="SUBMIT_DECRYPTION..."
                className="h-20 text-3xl font-black italic text-center border-white/10 bg-slate-950 text-white focus:border-secondary uppercase glow-text-secondary rounded-none"
                autoFocus
              />
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-16 rounded-none text-xs font-black uppercase tracking-[0.3em] bg-secondary text-black hover:opacity-90 transition-all italic shadow-[0_0_30px_rgba(6,182,212,0.3)]"
              >
                EXECUTE_SYNC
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
    <SceneContainer className="bg-[#020617]">
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}