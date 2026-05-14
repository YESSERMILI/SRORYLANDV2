"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { HelpCircle, Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft, Flame, Target } from "lucide-react";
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
        difficultyLevel: 'medium',
        previousQuestions: questions.map(q => q.question)
      });
      setQuestions(prev => [...prev, res]);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  }, [questions]);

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
    const correct = answer === questions[currentQuestionIndex].correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(prev => prev + 100 + (timeLeft * 10));
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: questions[currentQuestionIndex].question,
        userAnswer: answer || "Timed Out",
        correctAnswer: questions[currentQuestionIndex].correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation("Processing tactical data...");
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        const finalRewards = {
           xp: score + 500 + (streak * 50),
           coins: Math.floor(score / 5)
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
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-10">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[80px] animate-pulse rounded-full" />
            <div className="w-24 h-24 lg:w-40 lg:h-40 border-[8px] lg:border-[12px] border-primary/10 border-t-primary rounded-full animate-spin relative z-10" />
          </div>
          <div className="flex flex-col items-center gap-3">
            <p className="font-headline font-black uppercase tracking-[0.5em] text-primary animate-pulse text-[10px] lg:text-sm">Initiating Intelligence Core</p>
            <p className="text-[9px] lg:text-xs text-white/30 font-black uppercase tracking-widest italic">Syncing Combat Environment...</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-4 lg:p-10 gap-8 w-full max-w-7xl mx-auto overflow-hidden">
        {/* Battle HUD Top */}
        <div className="flex items-center justify-between hud-panel shadow-2xl w-full border-t-2 border-t-white/10">
          <div className="flex items-center gap-4 lg:gap-8">
            <Link href="/play" className="w-12 h-12 glass rounded-2xl flex items-center justify-center hover:bg-white/10 transition-colors group">
              <ChevronLeft className="w-6 h-6 group-hover:text-primary transition-colors" />
            </Link>
            <div className="flex flex-col gap-1">
               <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic">Battle Module</span>
               <span className="text-sm lg:text-2xl font-black font-headline tracking-tighter italic uppercase">Sector {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
             <div className={cn(
               "w-16 h-16 lg:w-24 lg:h-24 rounded-full border-[6px] lg:border-[10px] flex flex-col items-center justify-center transition-all duration-500 shadow-2xl bg-black/40 backdrop-blur-3xl",
               timeLeft < 5 ? "border-destructive animate-pulse shadow-[0_0_40px_rgba(239,68,68,0.4)]" : "border-primary shadow-[0_0_40px_rgba(167,139,250,0.2)]"
             )}>
                <Clock className={cn("w-4 h-4 lg:w-5 lg:h-5 mb-1", timeLeft < 5 ? "text-destructive" : "text-primary")} />
                <span className="text-lg lg:text-3xl font-black italic leading-none">{timeLeft}</span>
             </div>
          </div>

          <div className="flex items-center gap-6 lg:gap-10">
             <div className="hidden sm:flex flex-col items-end gap-1">
                <div className="flex items-center gap-2">
                   <Flame className={cn("w-4 h-4 transition-colors", streak > 0 ? "text-orange-500 fill-orange-500/20" : "text-white/10")} />
                   <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic">Combat Streak</span>
                </div>
                <span className="text-sm lg:text-2xl font-black font-headline text-orange-500 italic tracking-tighter">X{streak}</span>
             </div>
             <div className="flex flex-col items-end gap-1">
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic">IQ Score</span>
                <span className="text-sm lg:text-2xl font-black font-headline text-secondary italic tracking-tighter">{score.toLocaleString()}</span>
             </div>
          </div>
        </div>

        {/* Progress Grid */}
        <div className="w-full">
           <SegmentedProgress value={((currentQuestionIndex + 1) / QUESTION_LIMIT) * 100} segments={QUESTION_LIMIT} className="h-4 rounded-full" />
        </div>

        {/* Arena Core View */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:items-center animate-in zoom-in-95 duration-1000 relative">
           {/* Question Environment */}
           <div className="glass rounded-[4rem] p-10 lg:p-20 min-h-[350px] lg:min-h-[550px] flex flex-col items-center justify-center text-center relative overflow-hidden border-white/5 shadow-2xl">
              <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/10 blur-[120px] rounded-full translate-x-1/2 translate-y-1/2" />
              <div className="absolute top-10 left-1/2 -translate-x-1/2">
                <div className="bg-primary/20 px-8 py-2.5 rounded-full border border-primary/30 backdrop-blur-xl shadow-lg">
                  <span className="text-[9px] lg:text-[11px] font-black uppercase tracking-[0.5em] text-primary italic">{currentQ.category}</span>
                </div>
              </div>
              <p className="text-3xl lg:text-6xl font-black font-headline leading-[1.1] relative z-10 italic uppercase tracking-tighter drop-shadow-2xl">{currentQ.question}</p>
           </div>

           {/* Tactical Interface */}
           <div className="flex flex-col gap-6 h-full justify-center">
              <div className="grid grid-cols-1 gap-4">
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
                        "py-7 px-10 rounded-[2.5rem] glass font-black font-headline text-left transition-all relative overflow-hidden flex items-center justify-between border-white/5 shadow-xl active:scale-98 group lg:hover:scale-[1.03] lg:hover:bg-white/[0.08] lg:hover:border-primary/30",
                        isSelected && "border-primary/60 bg-primary/5",
                        isCorrectOption && "bg-green-500/20 border-green-500/60 text-green-400 shadow-[0_0_40px_rgba(34,197,94,0.4)]",
                        isWrongOption && "bg-destructive/20 border-destructive/60 text-destructive shadow-[0_0_40px_rgba(239,68,68,0.4)]",
                        showTruth && !isSelected && "bg-green-500/10 border-green-500/40 text-green-400/80"
                      )}
                    >
                      <span className="relative z-10 italic text-sm lg:text-xl tracking-tight">{option}</span>
                      <div className="flex items-center gap-4">
                        {isSelected && isCorrect === true && <CheckCircle2 className="w-8 h-8 lg:w-10 lg:h-10 text-green-400 animate-in zoom-in duration-300" />}
                        {isSelected && isCorrect === false && <XCircle className="w-8 h-8 lg:w-10 lg:h-10 text-destructive animate-in zoom-in duration-300" />}
                        {showTruth && !isSelected && <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8 text-green-400 opacity-50" />}
                        {!selectedAnswer && <div className="w-6 h-6 rounded-full border-2 border-white/10 group-hover:border-primary/50 transition-colors" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Tactical Intel Feed */}
              <div className={cn(
                 "glass rounded-[3rem] p-8 border-primary/30 shadow-2xl transition-all duration-700 relative overflow-hidden",
                 explanation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
              )}>
                   <div className="absolute top-0 right-0 p-4 opacity-5">
                      <Target className="w-32 h-32 text-primary rotate-12" />
                   </div>
                   <div className="flex items-start gap-8 relative z-10">
                      <div className="w-16 h-16 rounded-3xl bg-primary/10 border border-primary/20 shrink-0 flex items-center justify-center shadow-inner">
                         <Zap className="w-8 h-8 text-primary animate-pulse" />
                      </div>
                      <div className="space-y-2">
                         <h4 className="text-[10px] lg:text-xs font-black uppercase tracking-[0.4em] text-primary italic drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">Intelligence Insight</h4>
                         <p className="text-xs lg:text-lg text-white/90 leading-relaxed italic font-medium tracking-tight">"{explanation}"</p>
                      </div>
                   </div>
              </div>
           </div>
        </div>

        {/* Power-Up HUD */}
        <div className="flex justify-center lg:justify-end gap-6 py-6 lg:py-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
           <div className="flex flex-col items-center gap-3 group">
              <button className="w-16 h-16 lg:w-20 lg:h-20 glass rounded-[1.75rem] flex items-center justify-center border-white/10 group-hover:border-secondary transition-all hover:scale-110 active:scale-95 shadow-xl relative overflow-hidden">
                 <Shield className="w-8 h-8 text-secondary" />
                 <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <span className="text-[8px] font-black uppercase tracking-widest text-white/30">Shield</span>
           </div>
           <div className="flex flex-col items-center gap-3 group">
              <button className="w-16 h-16 lg:w-20 lg:h-20 glass rounded-[1.75rem] flex items-center justify-center border-white/10 group-hover:border-primary transition-all hover:scale-110 active:scale-95 shadow-xl relative overflow-hidden">
                 <Zap className="w-8 h-8 text-primary" />
                 <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <span className="text-[8px] font-black uppercase tracking-widest text-white/30">50/50</span>
           </div>
           <div className="flex flex-col items-center gap-3 group">
              <button className="w-16 h-16 lg:w-20 lg:h-20 glass rounded-[1.75rem] flex items-center justify-center border-white/10 group-hover:border-orange-500 transition-all hover:scale-110 active:scale-95 shadow-xl relative overflow-hidden">
                 <SkipForward className="w-8 h-8 text-orange-500" />
                 <div className="absolute inset-0 bg-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <span className="text-[8px] font-black uppercase tracking-widest text-white/30">Skip</span>
           </div>
        </div>
      </div>
    </SceneContainer>
  );
}