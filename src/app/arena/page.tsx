"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { HelpCircle, Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft, Flame, Target, Sparkles, Brain } from "lucide-react";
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
        <div className="flex-1 flex flex-col items-center justify-center p-10 gap-12">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 blur-[100px] animate-pulse rounded-full" />
            <div className="w-32 h-32 lg:w-48 lg:h-48 border-[12px] lg:border-[18px] border-white/5 border-t-primary rounded-full animate-spin relative z-10 shadow-3xl" />
            <div className="absolute inset-0 flex items-center justify-center z-20">
               <Brain className="w-12 h-12 lg:w-16 lg:h-16 text-primary animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="font-headline font-black uppercase tracking-[0.6em] text-primary animate-pulse text-[11px] lg:text-sm italic">Accessing Intelligence Core</p>
            <p className="text-[10px] lg:text-[12px] text-white/30 font-black uppercase tracking-[0.4em] italic leading-relaxed">Decrypting Sector Questions...</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-4 lg:p-12 gap-10 w-full max-w-7xl mx-auto overflow-hidden">
        {/* Battle HUD Top - Cinematic */}
        <div className="flex items-center justify-between hud-panel shadow-4xl w-full border-t-[4px] border-t-white/10 px-6 lg:px-12 py-5 lg:py-8">
          <div className="flex items-center gap-6 lg:gap-10">
            <Link href="/play" className="w-14 h-14 lg:w-16 lg:h-16 glass rounded-[1.5rem] flex items-center justify-center hover:bg-white/10 transition-all group border-white/10">
              <ChevronLeft className="w-7 h-7 group-hover:text-primary transition-colors" />
            </Link>
            <div className="flex flex-col gap-1 leading-none">
               <span className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.4em] text-white/20 italic">Combat Zone</span>
               <span className="text-lg lg:text-3xl font-black font-headline tracking-tighter italic uppercase drop-shadow-lg">Sector {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
             <div className={cn(
               "w-20 h-20 lg:w-28 lg:h-28 rounded-full border-[8px] lg:border-[12px] flex flex-col items-center justify-center transition-all duration-500 shadow-3xl bg-black/60 backdrop-blur-[40px] relative overflow-hidden",
               timeLeft < 5 ? "border-destructive animate-pulse shadow-[0_0_50px_rgba(239,68,68,0.5)] scale-110" : "border-primary shadow-[0_0_50px_rgba(167,139,250,0.3)]"
             )}>
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent" />
                <Clock className={cn("w-5 h-5 lg:w-6 lg:h-6 mb-1 relative z-10", timeLeft < 5 ? "text-destructive" : "text-primary")} />
                <span className="text-2xl lg:text-4xl font-black italic leading-none relative z-10">{timeLeft}</span>
             </div>
          </div>

          <div className="flex items-center gap-8 lg:gap-14">
             <div className="hidden sm:flex flex-col items-end gap-1 leading-none">
                <div className="flex items-center gap-2">
                   <Flame className={cn("w-5 h-5 transition-all", streak > 0 ? "text-orange-500 fill-orange-500/20 drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]" : "text-white/10")} />
                   <span className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.4em] text-white/20 italic">Grid Streak</span>
                </div>
                <span className="text-xl lg:text-3xl font-black font-headline text-orange-500 italic tracking-tighter">X{streak}</span>
             </div>
             <div className="flex flex-col items-end gap-1 leading-none">
                <span className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.4em] text-white/20 italic">Battle Score</span>
                <span className="text-xl lg:text-3xl font-black font-headline text-secondary italic tracking-tighter drop-shadow-[0_0_10px_rgba(6,182,212,0.4)]">{score.toLocaleString()}</span>
             </div>
          </div>
        </div>

        {/* Tactical Progress */}
        <div className="w-full px-2">
           <SegmentedProgress value={((currentQuestionIndex + 1) / QUESTION_LIMIT) * 100} segments={QUESTION_LIMIT} className="h-6 rounded-full border-white/5" />
        </div>

        {/* Arena Core View - High Immersive Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-center animate-in zoom-in-95 duration-1000 relative">
           {/* Question Environment */}
           <div className="glass rounded-[4.5rem] p-12 lg:p-24 min-h-[400px] lg:min-h-[600px] flex flex-col items-center justify-center text-center relative overflow-hidden border-white/10 shadow-4xl group">
              <div className="absolute top-0 left-0 w-80 h-80 bg-primary/10 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/20 transition-all duration-1000" />
              <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/10 blur-[150px] rounded-full translate-x-1/2 translate-y-1/2 group-hover:bg-secondary/20 transition-all duration-1000" />
              <div className="absolute top-12 left-1/2 -translate-x-1/2">
                <div className="bg-primary/20 px-10 py-3 rounded-full border border-primary/40 backdrop-blur-2xl shadow-3xl">
                  <span className="text-[10px] lg:text-[12px] font-black uppercase tracking-[0.6em] text-primary italic drop-shadow-lg">{currentQ.category}</span>
                </div>
              </div>
              <h3 className="text-4xl lg:text-7xl font-black font-headline leading-[1.05] relative z-10 italic uppercase tracking-tighter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
                {currentQ.question}
              </h3>
           </div>

           {/* Tactical Answer Grid */}
           <div className="flex flex-col gap-8 h-full justify-center">
              <div className="grid grid-cols-1 gap-5">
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
                        "py-8 px-12 rounded-[3rem] glass font-black font-headline text-left transition-all relative overflow-hidden flex items-center justify-between border-white/10 shadow-2xl active:scale-98 group lg:hover:scale-[1.03] lg:hover:bg-white/[0.08] lg:hover:border-primary/40",
                        isSelected && "border-primary/70 bg-primary/10",
                        isCorrectOption && "bg-green-500/20 border-green-500/70 text-green-400 shadow-[0_0_50px_rgba(34,197,94,0.5)]",
                        isWrongOption && "bg-destructive/20 border-destructive/70 text-destructive shadow-[0_0_50px_rgba(239,68,68,0.5)]",
                        showTruth && !isSelected && "bg-green-500/10 border-green-500/40 text-green-400/90"
                      )}
                    >
                      <span className="relative z-10 italic text-lg lg:text-2xl tracking-tight leading-none">{option}</span>
                      <div className="flex items-center gap-5">
                        {isSelected && isCorrect === true && <CheckCircle2 className="w-10 h-10 lg:w-12 lg:h-12 text-green-400 animate-in zoom-in duration-500 drop-shadow-lg" />}
                        {isSelected && isCorrect === false && <XCircle className="w-10 h-10 lg:w-12 lg:h-12 text-destructive animate-in zoom-in duration-500 drop-shadow-lg" />}
                        {showTruth && !isSelected && <CheckCircle2 className="w-8 h-8 lg:w-10 lg:h-10 text-green-400 opacity-60" />}
                        {!selectedAnswer && <div className="w-8 h-8 rounded-full border-[3px] border-white/10 group-hover:border-primary/60 transition-all shadow-inner" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Tactical Intel Feed - Cinematic Reveal */}
              <div className={cn(
                 "glass rounded-[3.5rem] p-10 border-primary/40 shadow-4xl transition-all duration-1000 relative overflow-hidden",
                 explanation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"
              )}>
                   <div className="absolute top-0 right-0 p-6 opacity-5">
                      <Target className="w-40 h-40 text-primary rotate-12" />
                   </div>
                   <div className="flex items-start gap-10 relative z-10">
                      <div className="w-20 h-20 rounded-[1.75rem] bg-primary/20 border-2 border-primary/30 shrink-0 flex items-center justify-center shadow-[0_0_20px_rgba(167,139,250,0.3)]">
                         <Zap className="w-10 h-10 text-primary animate-pulse" />
                      </div>
                      <div className="space-y-3">
                         <div className="flex items-center gap-3">
                            <h4 className="text-[11px] lg:text-[13px] font-black uppercase tracking-[0.5em] text-primary italic drop-shadow-[0_0_10px_rgba(167,139,250,0.6)]">Intelligence Extract</h4>
                            <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                         </div>
                         <p className="text-sm lg:text-xl text-white/95 leading-relaxed italic font-medium tracking-tight">"{explanation}"</p>
                      </div>
                   </div>
              </div>
           </div>
        </div>

        {/* Power-Up HUD Dock */}
        <div className="flex justify-center lg:justify-end gap-8 py-8 lg:py-14 animate-in fade-in slide-in-from-bottom-6 duration-1000">
           <div className="flex flex-col items-center gap-4 group">
              <button className="w-20 h-20 lg:w-24 lg:h-24 glass rounded-[2rem] flex items-center justify-center border-white/10 group-hover:border-secondary transition-all hover:scale-110 active:scale-95 shadow-3xl relative overflow-hidden group/pwr">
                 <Shield className="w-10 h-10 text-secondary relative z-10 group-hover/pwr:scale-110 transition-transform" />
                 <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="absolute bottom-0 inset-x-0 h-1 bg-secondary shadow-[0_0_10px_rgba(6,182,212,1)]" />
              </button>
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 italic">Error Shield</span>
           </div>
           <div className="flex flex-col items-center gap-4 group">
              <button className="w-20 h-20 lg:w-24 lg:h-24 glass rounded-[2rem] flex items-center justify-center border-white/10 group-hover:border-primary transition-all hover:scale-110 active:scale-95 shadow-3xl relative overflow-hidden group/pwr">
                 <HelpCircle className="w-10 h-10 text-primary relative z-10 group-hover/pwr:scale-110 transition-transform" />
                 <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="absolute bottom-0 inset-x-0 h-1 bg-primary shadow-[0_0_10px_rgba(167,139,250,1)]" />
              </button>
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 italic">Tactical 50/50</span>
           </div>
           <div className="flex flex-col items-center gap-4 group">
              <button className="w-20 h-20 lg:w-24 lg:h-24 glass rounded-[2rem] flex items-center justify-center border-white/10 group-hover:border-orange-500 transition-all hover:scale-110 active:scale-95 shadow-3xl relative overflow-hidden group/pwr">
                 <SkipForward className="w-10 h-10 text-orange-500 relative z-10 group-hover/pwr:scale-110 transition-transform" />
                 <div className="absolute inset-0 bg-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="absolute bottom-0 inset-x-0 h-1 bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,1)]" />
              </button>
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/30 italic">Grid Skip</span>
           </div>
        </div>
      </div>
    </SceneContainer>
  );
}