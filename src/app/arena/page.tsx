"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { HelpCircle, Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft, Flame, Target, Sparkles, Brain, Cpu, Activity } from "lucide-react";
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
  const [gameOver, setGameOver] = useState(false);

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setExplanation(null);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setTimeLeft(15);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: score > 500 ? 'hard' : 'medium',
        previousQuestions: questions.map(q => q.question)
      });
      setQuestions(prev => [...prev, res]);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  }, [questions, score]);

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
      const streakBonus = streak * 50;
      setScore(prev => prev + 100 + bonus + streakBonus);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "Timed Out",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation("Analyzing grid anomalies...");
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        const finalRewards = {
           xp: score + 500 + (streak * 100),
           coins: Math.floor(score / 5),
           tickets: score > 800 ? 1 : 0
        };
        addRewards(finalRewards);
        setTimeout(() => router.push(`/results?score=${score}`), 2000);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 4000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <SceneContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-10 gap-10">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[80px] animate-pulse rounded-full" />
            <div className="w-32 h-32 border-8 border-white/5 border-t-primary rounded-full animate-spin relative z-10" />
            <div className="absolute inset-0 flex items-center justify-center">
               <Cpu className="w-10 h-10 text-primary animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary italic">Syncing Protocol</p>
            <p className="text-[8px] text-white/30 font-black uppercase tracking-[0.3em]">Extracting IQ Core...</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-4 lg:p-10 gap-8 w-full max-w-7xl mx-auto overflow-hidden">
        {/* Battle HUD */}
        <div className="hud-panel p-5 flex items-center justify-between border-white/10">
          <div className="flex items-center gap-6">
            <Link href="/play" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-white/5 transition-all">
              <ChevronLeft className="w-5 h-5 text-white/40" />
            </Link>
            <div className="flex flex-col">
               <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white/20 italic">Combat Node</span>
               <span className="text-sm lg:text-xl font-black italic uppercase">Sector {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
             <div className={cn(
               "w-16 h-16 lg:w-20 lg:h-20 glass rounded-full border-2 flex flex-col items-center justify-center transition-all duration-500",
               timeLeft < 5 ? "border-destructive animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.3)]" : "border-primary/40 shadow-[0_0_20px_rgba(190,100,50,0.1)]"
             )}>
                <Clock className={cn("w-4 h-4 mb-0.5", timeLeft < 5 ? "text-destructive" : "text-primary")} />
                <span className="text-xl lg:text-2xl font-black italic leading-none">{timeLeft}</span>
             </div>
          </div>

          <div className="flex items-center gap-8">
             <div className="hidden sm:flex flex-col items-end gap-1">
                <div className="flex items-center gap-2">
                   <Flame className={cn("w-3 h-3 transition-all", streak > 0 ? "text-orange-500 fill-orange-500/20" : "text-white/10")} />
                   <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white/20 italic">Streak</span>
                </div>
                <span className="text-sm lg:text-xl font-black text-orange-500 italic">X{streak}</span>
             </div>
             <div className="flex flex-col items-end gap-1">
                <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white/20 italic">IQ Output</span>
                <span className="text-sm lg:text-xl font-black text-primary italic">{score.toLocaleString()}</span>
             </div>
          </div>
        </div>

        {/* Neural Grid - Main Interaction */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:items-center animate-in zoom-in-95 duration-1000 relative">
           
           {/* Question Environment */}
           <div className="hud-panel p-10 lg:p-16 aspect-square lg:aspect-auto lg:h-full flex flex-col items-center justify-center text-center relative border-white/5 shadow-2xl">
              <div className="absolute top-0 left-0 w-40 h-40 bg-primary/5 blur-[80px] rounded-full" />
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                <div className="px-5 py-1.5 glass rounded-full border-primary/20">
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] text-primary italic">{currentQ.category}</span>
                </div>
              </div>
              <h3 className="text-2xl lg:text-4xl font-black italic uppercase leading-tight tracking-tight drop-shadow-2xl">
                {currentQ.question}
              </h3>
           </div>

           {/* Option Matrix */}
           <div className="flex flex-col gap-6">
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
                        "p-6 glass rounded-xl text-left transition-all relative overflow-hidden flex items-center justify-between border-white/5 shadow-xl hover:bg-white/[0.05] group active:scale-[0.98]",
                        isSelected && "border-primary/50 bg-primary/5",
                        isCorrectOption && "bg-green-500/10 border-green-500/50 text-green-400 shadow-[0_0_30px_rgba(34,197,94,0.2)]",
                        isWrongOption && "bg-destructive/10 border-destructive/50 text-destructive shadow-[0_0_30px_rgba(239,68,68,0.2)]",
                        showTruth && !isSelected && "bg-green-500/5 border-green-500/30 text-green-400/70"
                      )}
                    >
                      <span className="relative z-10 italic text-sm lg:text-lg font-bold tracking-tight">{option}</span>
                      <div className="flex items-center gap-4">
                        {isSelected && isCorrect === true && <CheckCircle2 className="w-6 h-6 text-green-400 animate-in zoom-in" />}
                        {isSelected && isCorrect === false && <XCircle className="w-6 h-6 text-destructive animate-in zoom-in" />}
                        {showTruth && !isSelected && <CheckCircle2 className="w-5 h-5 text-green-400 opacity-50" />}
                        {!selectedAnswer && <div className="w-5 h-5 rounded-full border-2 border-white/5 group-hover:border-primary/40 transition-all" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Intelligence Feed */}
              <div className={cn(
                 "glass rounded-xl p-6 border-primary/20 transition-all duration-700 relative overflow-hidden",
                 explanation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
              )}>
                   <div className="flex items-start gap-6 relative z-10">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 shrink-0 flex items-center justify-center">
                         <Zap className="w-6 h-6 text-primary animate-pulse" />
                      </div>
                      <div className="space-y-1">
                         <div className="flex items-center gap-2">
                            <h4 className="text-[9px] font-black uppercase tracking-[0.4em] text-primary italic">Intelligence Feed</h4>
                            <Sparkles className="w-2.5 h-2.5 text-primary" />
                         </div>
                         <p className="text-xs lg:text-sm text-white/80 leading-relaxed italic font-medium tracking-tight">"{explanation}"</p>
                      </div>
                   </div>
              </div>
           </div>
        </div>

        {/* Power-Up Rack */}
        <div className="flex justify-center gap-6 py-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
           {[
             { icon: Shield, label: 'E-SHIELD', color: 'text-secondary' },
             { icon: HelpCircle, label: '50/50', color: 'text-primary' },
             { icon: SkipForward, label: 'G-SKIP', color: 'text-orange-500' }
           ].map((pwr, i) => (
             <div key={i} className="flex flex-col items-center gap-2">
                <button className="w-14 h-14 glass rounded-xl flex items-center justify-center hover:bg-white/5 transition-all hover:scale-105 active:scale-90 shadow-lg border-white/5 group">
                   <pwr.icon className={cn("w-6 h-6 transition-transform group-hover:scale-110", pwr.color)} />
                   <div className="absolute bottom-0 inset-x-1 h-0.5 bg-current opacity-20" />
                </button>
                <span className="text-[7px] font-black uppercase tracking-widest text-white/20 italic">{pwr.label}</span>
             </div>
           ))}
        </div>
      </div>
    </SceneContainer>
  );
}
