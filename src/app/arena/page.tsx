"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft, TrendingUp, Cpu, Terminal, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const QUESTION_LIMIT = 5;

export default function ArenaPage() {
  const router = useRouter();
  const { addRewards } = useGameData();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<AdaptiveQuizQuestionGenerationOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [combo, setCombo] = useState(1);
  const [gameOver, setGameOver] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setExplanation(null);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setTimeLeft(15);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: streak > 3 ? 'hard' : 'medium',
        previousQuestions: questions.map(q => q.question)
      });
      setQuestions(prev => [...prev, res]);
      setLoading(false);
    } catch (err) {
      console.error("Critical mission failure:", err);
    }
  }, [questions, streak]);

  useEffect(() => {
    fetchQuestion();
  }, []);

  // Safe timer logic to avoid state-update-during-render errors
  useEffect(() => {
    if (loading || gameOver || selectedAnswer) {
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
  }, [loading, gameOver, selectedAnswer]);

  // Watch for timeout
  useEffect(() => {
    if (timeLeft === 0 && !selectedAnswer && !loading && !gameOver) {
      handleSelect("");
    }
  }, [timeLeft]);

  const handleSelect = async (answer: string) => {
    if (selectedAnswer || loading) return;
    
    setSelectedAnswer(answer);
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    const correct = answer === currentQ.correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      const bonus = timeLeft * 5;
      const comboBonus = Math.floor(combo * 15);
      setScore(prev => prev + 100 + bonus + comboBonus);
      setStreak(prev => prev + 1);
      if (timeLeft > 10) setCombo(prev => Math.min(prev + 0.2, 3));
    } else {
      setStreak(0);
      setCombo(1);
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "TIME_OUT",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation("Neural data corrupted. Logic verification failed.");
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        const finalRewards = {
           xp: score + 200,
           coins: Math.floor(score / 4),
           tickets: score > 1000 ? 1 : 0
        };
        addRewards(finalRewards);
        router.push(`/results?score=${score}`);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 3000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <SceneContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4">
          <div className="w-12 h-12 border-b-2 border-primary rounded-full animate-spin" />
          <p className="text-[10px] font-technical text-primary italic animate-pulse">Establishing Neural Link...</p>
        </div>
      </SceneContainer>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-4 lg:p-12 w-full max-w-7xl mx-auto gap-6 overflow-hidden">
        
        {/* Slim HUD */}
        <div className="glass-panel p-3 lg:p-4 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/play" className="w-8 h-8 hud-item rounded flex items-center justify-center hover:bg-white/5">
              <ChevronLeft className="w-4 h-4 text-white/40" />
            </Link>
            <div className="flex flex-col">
               <span className="text-[8px] font-technical text-white/20">Mission Arena</span>
               <span className="text-xs font-bold italic uppercase leading-none">Node 0{currentQuestionIndex + 1} / 0{QUESTION_LIMIT}</span>
            </div>
          </div>

          <div className="flex items-center gap-8">
             <div className="flex flex-col items-center">
                <span className="text-[7px] font-technical text-white/20">Timer</span>
                <div className={cn(
                  "flex items-center gap-2 transition-colors",
                  timeLeft < 5 ? "text-destructive" : "text-primary"
                )}>
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-sm font-black italic">{timeLeft}S</span>
                </div>
             </div>
             
             <div className="hidden sm:flex flex-col items-end">
                <span className="text-[7px] font-technical text-white/20">Combo</span>
                <span className="text-xs font-black text-secondary italic">X{combo.toFixed(1)}</span>
             </div>

             <div className="flex flex-col items-end">
                <span className="text-[7px] font-technical text-white/20">Score</span>
                <span className="text-sm font-black text-primary italic">{score}</span>
             </div>
          </div>
        </div>

        {/* Main Interface */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-hidden">
           
           {/* Question Data */}
           <div className="lg:col-span-7 h-full flex flex-col gap-6">
              <div className="flex-1 glass-panel p-8 lg:p-16 rounded-xl flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Terminal className="w-48 h-48" />
                </div>
                <div className="px-3 py-1 rounded bg-primary/10 border border-primary/20 mb-8">
                  <span className="text-[8px] font-technical text-primary">{currentQ.category}</span>
                </div>
                <h3 className={cn(
                  "text-xl lg:text-3xl font-bold italic uppercase leading-tight tracking-tight",
                  isCorrect === false && "animate-glitch text-destructive",
                  isCorrect === true && "text-primary"
                )}>
                  {currentQ.question}
                </h3>
              </div>

              {/* Neural Explanation */}
              <div className={cn(
                 "glass-panel p-6 rounded-lg border-primary/20 transition-all duration-500",
                 explanation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
              )}>
                   <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded hud-item flex items-center justify-center">
                         <Info className="w-4 h-4 text-primary" />
                      </div>
                      <div className="space-y-1">
                         <h4 className="text-[8px] font-technical text-primary">Intelligence Report</h4>
                         <p className="text-[11px] text-white/70 italic leading-relaxed">{explanation}</p>
                      </div>
                   </div>
              </div>
           </div>

           {/* Input Matrix */}
           <div className="lg:col-span-5 flex flex-col gap-4 h-full justify-center">
              <div className="grid grid-cols-1 gap-3">
                {currentQ.options.map((option, i) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrectOption = isSelected && isCorrect === true;
                  const isWrongOption = isSelected && isCorrect === false;
                  const showTruth = selectedAnswer && option === currentQ.correctAnswer;
                  
                  return (
                    <button 
                      key={i}
                      onClick={() => handleSelect(option)}
                      disabled={!!selectedAnswer}
                      className={cn(
                        "p-5 glass-panel rounded-lg text-left transition-all relative flex items-center justify-between group active:scale-[0.98]",
                        isSelected && "border-primary/50",
                        isCorrectOption && "bg-green-500/10 border-green-500/40 text-green-400",
                        isWrongOption && "bg-destructive/10 border-destructive/40 text-destructive",
                        showTruth && !isSelected && "bg-green-500/5 border-green-500/20 text-green-400/50"
                      )}
                    >
                      <span className="italic text-xs lg:text-sm font-bold uppercase tracking-tight">{option}</span>
                      <div className="flex items-center gap-3">
                        {isSelected && isCorrect === true && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                        {isSelected && isCorrect === false && <XCircle className="w-5 h-5 text-destructive" />}
                        {showTruth && !isSelected && <CheckCircle2 className="w-4 h-4 text-green-400 opacity-40" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Power-ups */}
              <div className="flex justify-center gap-4 mt-4">
                 {[
                   { icon: Shield, label: 'E-SHIELD', color: 'text-secondary' },
                   { icon: Zap, label: '50/50', color: 'text-primary' },
                   { icon: SkipForward, label: 'G-SKIP', color: 'text-orange-500' }
                 ].map((pwr, i) => (
                   <button key={i} className="flex flex-col items-center gap-1.5 group">
                      <div className="w-10 h-10 glass-panel rounded flex items-center justify-center hover:bg-white/5 transition-all group-active:scale-90">
                         <pwr.icon className={cn("w-4 h-4", pwr.color)} />
                      </div>
                      <span className="text-[7px] font-technical text-white/20">{pwr.label}</span>
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </SceneContainer>
  );
}
