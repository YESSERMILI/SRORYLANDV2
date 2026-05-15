"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft, Info, Trophy, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const QUESTION_LIMIT = 5;

function ArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "ranked";
  const tournamentId = searchParams.get("id");
  
  const { addRewards, recordTournamentScore } = useGameData();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<AdaptiveQuizQuestionGenerationOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(mode === 'tournament' ? 10 : 15);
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
    setTimeLeft(mode === 'tournament' ? 10 : 15);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: mode === 'tournament' ? 'hard' : (streak > 3 ? 'hard' : 'medium'),
        previousQuestions: questions.map(q => q.question)
      });
      setQuestions(prev => [...prev, res]);
      setLoading(false);
    } catch (err) {
      console.error("Critical error fetching question:", err);
    }
  }, [questions, streak, mode]);

  useEffect(() => {
    fetchQuestion();
  }, []);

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
      const bonus = timeLeft * 10;
      const comboBonus = Math.floor(combo * 20);
      setScore(prev => prev + 100 + bonus + comboBonus);
      setStreak(prev => prev + 1);
      setCombo(prev => Math.min(prev + 0.5, 5));
    } else {
      setStreak(0);
      setCombo(1);
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "Timed out",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation("Could not generate a detailed explanation at this time.");
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        if (mode === 'tournament' && tournamentId) {
          recordTournamentScore(parseInt(tournamentId), score);
        }
        
        const finalRewards = {
           xp: score + 200,
           coins: Math.floor(score / 4),
           tickets: score > 1000 ? 1 : 0
        };
        addRewards(finalRewards);
        router.push(`/results?score=${score}&mode=${mode}`);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 4000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-bold text-primary animate-pulse uppercase tracking-[0.2em]">Preparing Quiz Battle...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-12 w-full max-w-7xl mx-auto gap-8 overflow-hidden">
      
      {/* Header Info */}
      <div className="glass-panel p-6 rounded-3xl flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center hover:bg-white/5">
            <ChevronLeft className="w-6 h-6 text-muted-foreground" />
          </Link>
          <div className="flex flex-col">
             <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{mode === 'tournament' ? 'Tournament Match' : 'Quiz Battle'}</span>
             <span className="text-xl font-extrabold tracking-tight">Question {currentQuestionIndex + 1} / {QUESTION_LIMIT}</span>
          </div>
        </div>

        <div className="flex items-center gap-10">
           <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Time Left</span>
              <div className={cn(
                "flex items-center gap-2 text-2xl font-extrabold transition-colors",
                timeLeft < 5 ? "text-destructive" : "text-primary"
              )}>
                <Clock className="w-5 h-5" />
                <span>{timeLeft}s</span>
              </div>
           </div>
           
           <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Multiplier</span>
              <span className="text-2xl font-extrabold text-secondary">x{combo.toFixed(1)}</span>
           </div>

           <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Total Points</span>
              <span className="text-2xl font-extrabold text-primary">{score.toLocaleString()}</span>
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden">
         
         {/* Question Area */}
         <div className="lg:col-span-7 h-full flex flex-col gap-6">
            <div className="flex-1 glass-panel p-10 lg:p-20 rounded-[3rem] flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-[0.03]">
                <Target className="w-64 h-64" />
              </div>
              <div className="px-5 py-2 rounded-full bg-primary/10 border border-primary/20 mb-10">
                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{currentQ.category}</span>
              </div>
              <h3 className={cn(
                "text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight",
                isCorrect === false && "text-destructive",
                isCorrect === true && "text-primary"
              )}>
                {currentQ.question}
              </h3>
            </div>

            {/* Explanation Area */}
            <div className={cn(
               "glass-panel p-8 rounded-3xl transition-all duration-700",
               explanation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
            )}>
                 <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                       <Info className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                       <h4 className="text-[11px] font-bold text-primary uppercase tracking-widest">Knowledge Insights</h4>
                       <p className="text-sm text-muted-foreground leading-relaxed italic">{explanation}</p>
                    </div>
                 </div>
            </div>
         </div>

         {/* Options Area */}
         <div className="lg:col-span-5 flex flex-col gap-5 h-full justify-center">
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
                      "p-8 glass-panel rounded-[2rem] text-left transition-all relative flex items-center justify-between group active:scale-[0.98]",
                      isSelected && "ring-2 ring-primary/50",
                      isCorrectOption && "bg-green-500/10 border-green-500/30 text-green-500",
                      isWrongOption && "bg-destructive/10 border-destructive/30 text-destructive",
                      showTruth && !isSelected && "bg-green-500/5 border-green-500/20 text-green-500/60"
                    )}
                  >
                    <span className="text-lg font-bold tracking-tight">{option}</span>
                    <div className="flex items-center gap-4">
                      {isSelected && isCorrect === true && <CheckCircle2 className="w-8 h-8 text-green-500" />}
                      {isSelected && isCorrect === false && <XCircle className="w-8 h-8 text-destructive" />}
                      {showTruth && !isSelected && <CheckCircle2 className="w-6 h-6 text-green-500/40" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Support Actions */}
            <div className="flex justify-center gap-8 mt-8">
               {[
                 { icon: Shield, label: 'Protector', color: 'text-secondary' },
                 { icon: Zap, label: '50/50', color: 'text-primary' },
                 { icon: SkipForward, label: 'Skip', color: 'text-orange-500' }
               ].map((pwr, i) => (
                 <button key={i} className="flex flex-col items-center gap-3 group">
                    <div className="w-14 h-14 glass-panel rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all border-white/10 group-active:scale-90">
                       <pwr.icon className={cn("w-6 h-6", pwr.color)} />
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{pwr.label}</span>
                 </button>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}

export default function ArenaPage() {
  return (
    <SceneContainer>
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-muted-foreground font-bold animate-pulse">Initializing Hub...</div>}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}
