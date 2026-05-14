
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { HelpCircle, Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft, Flame, Target, Sparkles, Brain, Cpu, Terminal, TrendingUp } from "lucide-react";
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

  useEffect(() => {
    if (loading || gameOver || selectedAnswer) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSelect("");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, gameOver, selectedAnswer]);

  const handleSelect = async (answer: string) => {
    if (selectedAnswer || loading) return;
    
    setSelectedAnswer(answer);
    const currentQ = questions[currentQuestionIndex];
    const correct = answer === currentQ.correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      const bonus = timeLeft * 10;
      const comboBonus = combo * 25;
      setScore(prev => prev + 100 + bonus + comboBonus);
      setStreak(prev => prev + 1);
      if (timeLeft > 10) setCombo(prev => Math.min(prev + 0.5, 4));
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
      setExplanation("ERROR: Neural data corrupted. Analysis incomplete.");
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        const finalRewards = {
           xp: score + 500,
           coins: Math.floor(score / 5),
           tickets: score > 1500 ? 1 : 0,
           boxes: score > 2000 ? 1 : 0
        };
        addRewards(finalRewards);
        setTimeout(() => router.push(`/results?score=${score}`), 1500);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 3500);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <SceneContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-10 gap-6">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[60px] animate-pulse rounded-full" />
            <div className="w-20 h-20 border-2 border-white/5 border-t-primary rounded-full animate-spin relative z-10 flex items-center justify-center">
               <Cpu className="w-6 h-6 text-primary animate-pulse" />
            </div>
          </div>
          <div className="text-center space-y-1">
            <p className="text-[8px] font-black uppercase tracking-[0.5em] text-primary italic">Initializing Tactical Link</p>
            <p className="text-[6px] font-mono text-white/20">ESTABLISHING_NEURAL_LINK_0x429</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-4 lg:p-8 gap-4 w-full max-w-[1400px] mx-auto overflow-hidden">
        
        {/* Tactical HUD */}
        <div className="hud-panel p-4 flex items-center justify-between border-white/10 cyber-grid-bg rounded-xl">
          <div className="flex items-center gap-4">
            <Link href="/play" className="w-9 h-9 hud-glass rounded flex items-center justify-center hover:bg-white/5 transition-all">
              <ChevronLeft className="w-4 h-4 text-white/30" />
            </Link>
            <div className="flex flex-col">
               <span className="text-[7px] font-black uppercase tracking-[0.3em] text-white/20 italic">Sector Arena</span>
               <span className="text-xs lg:text-base font-black italic uppercase">Level 0{currentQuestionIndex + 1} / 0{QUESTION_LIMIT}</span>
            </div>
          </div>

          <div className="flex flex-col items-center relative">
             {combo > 1 && (
               <div className="absolute -top-10 left-1/2 -translate-x-1/2 animate-bounce">
                 <div className="px-2 py-0.5 bg-primary text-black text-[10px] font-black italic rounded flex items-center gap-1">
                   <TrendingUp className="w-3 h-3" /> COMBO X{combo}
                 </div>
               </div>
             )}
             <div className={cn(
               "px-4 py-1.5 rounded border-2 flex items-center gap-3 transition-all duration-500",
               timeLeft < 5 ? "border-destructive/40 bg-destructive/5 text-destructive animate-pulse" : "border-primary/20 bg-primary/5 text-primary"
             )}>
                <Clock className="w-3.5 h-3.5" />
                <span className="text-sm lg:text-lg font-black italic leading-none">{timeLeft}S</span>
             </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="hidden sm:flex flex-col items-end">
                <span className="text-[7px] font-black uppercase tracking-[0.3em] text-white/20 italic">STREAK</span>
                <span className="text-sm lg:text-lg font-black text-orange-500 italic">X{streak}</span>
             </div>
             <div className="flex flex-col items-end">
                <span className="text-[7px] font-black uppercase tracking-[0.3em] text-white/20 italic">SCORE</span>
                <span className="text-sm lg:text-lg font-black text-primary italic">{score.toLocaleString()}</span>
             </div>
          </div>
        </div>

        {/* Main Grid Interface */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:items-center">
           
           {/* Data Display */}
           <div className="hud-panel p-8 lg:p-12 h-full flex flex-col items-center justify-center text-center relative cyber-grid-bg rounded-2xl border-white/5">
              <div className="absolute top-4 right-4 opacity-5">
                <Terminal className="w-32 h-32" />
              </div>
              <div className="absolute top-6 left-1/2 -translate-x-1/2">
                <div className="px-3 py-1 hud-glass rounded border border-primary/20">
                  <span className="text-[7px] font-black uppercase tracking-[0.4em] text-primary italic">{currentQ.category}</span>
                </div>
              </div>
              <h3 className={cn(
                "text-xl lg:text-3xl font-black italic uppercase leading-tight tracking-tight mt-6 transition-all",
                isCorrect === false && "animate-glitch text-destructive",
                isCorrect === true && "text-primary"
              )}>
                {currentQ.question}
              </h3>
           </div>

           {/* Input Matrix */}
           <div className="flex flex-col gap-4">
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
                        "p-5 hud-glass rounded-xl text-left transition-all relative flex items-center justify-between group active:scale-[0.98] border border-white/5",
                        isSelected && "border-primary/50 bg-primary/5",
                        isCorrectOption && "bg-green-500/10 border-green-500/40 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.1)]",
                        isWrongOption && "bg-destructive/10 border-destructive/40 text-destructive",
                        showTruth && !isSelected && "bg-green-500/5 border-green-500/20 text-green-400/50"
                      )}
                    >
                      <span className="italic text-xs lg:text-sm font-bold tracking-tight uppercase">{option}</span>
                      <div className="flex items-center gap-3">
                        {isSelected && isCorrect === true && <CheckCircle2 className="w-5 h-5 text-green-400 animate-in zoom-in" />}
                        {isSelected && isCorrect === false && <XCircle className="w-5 h-5 text-destructive animate-in zoom-in" />}
                        {showTruth && !isSelected && <CheckCircle2 className="w-4 h-4 text-green-400 opacity-40" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Neural Intel Feed */}
              <div className={cn(
                 "hud-panel p-5 border-primary/20 transition-all duration-700 rounded-xl",
                 explanation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
              )}>
                   <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded border border-primary/20 bg-primary/5 shrink-0 flex items-center justify-center">
                         <Zap className="w-5 h-5 text-primary animate-pulse" />
                      </div>
                      <div className="space-y-1">
                         <div className="flex items-center gap-2">
                            <h4 className="text-[7px] font-black uppercase tracking-[0.3em] text-primary italic">Mission Intelligence</h4>
                            <div className="w-1 h-1 rounded-full bg-primary" />
                         </div>
                         <p className="text-[10px] lg:text-xs text-white/70 leading-relaxed italic font-medium">"{explanation}"</p>
                      </div>
                   </div>
              </div>
           </div>
        </div>

        {/* Tactical Aux Controls */}
        <div className="flex justify-center gap-4 py-2">
           {[
             { icon: Shield, label: 'E-SHIELD', color: 'text-secondary' },
             { icon: HelpCircle, label: '50/50', color: 'text-primary' },
             { icon: SkipForward, label: 'G-SKIP', color: 'text-orange-500' }
           ].map((pwr, i) => (
             <div key={i} className="flex flex-col items-center gap-1.5">
                <button className="w-12 h-12 hud-glass rounded-xl flex items-center justify-center hover:bg-white/5 transition-all hover:scale-105 active:scale-90 border border-white/5 group relative overflow-hidden">
                   <pwr.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", pwr.color)} />
                   <div className="absolute bottom-0 inset-x-0 h-[1px] bg-current opacity-20" />
                </button>
                <span className="text-[6px] font-black uppercase tracking-widest text-white/20 italic">{pwr.label}</span>
             </div>
           ))}
        </div>
      </div>
    </SceneContainer>
  );
}
