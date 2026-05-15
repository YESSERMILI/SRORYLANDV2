"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft, Info, Trophy, Target, Type, Puzzle } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";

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
  const [wordInput, setWordInput] = useState("");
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
    setWordInput("");
    setIsCorrect(null);
    setTimeLeft(mode === 'tournament' ? 8 : 15);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: mode === 'tournament' ? 'hard' : (streak > 3 ? 'hard' : 'medium'),
        previousQuestions: questions.map(q => q.question),
        mode: mode as any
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
    if (loading || gameOver || selectedAnswer || isCorrect !== null) {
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
  }, [loading, gameOver, selectedAnswer, isCorrect]);

  useEffect(() => {
    if (timeLeft === 0 && !selectedAnswer && !loading && !gameOver && isCorrect === null) {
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
      const bonus = timeLeft * 15;
      const comboBonus = Math.floor(combo * 50);
      setScore(prev => prev + 200 + bonus + comboBonus);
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
      setExplanation(`The correct answer was "${currentQ.correctAnswer}".`);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        if (mode === 'tournament' && tournamentId) {
          recordTournamentScore(parseInt(tournamentId), score);
        }
        
        const finalRewards = {
           xp: score + (mode === 'tournament' ? 500 : 200),
           coins: Math.floor(score / 3),
           boxes: score > 1500 ? 1 : 0
        };
        addRewards(finalRewards);
        router.push(`/results?score=${score}&mode=${mode}`);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 3500);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 gap-8">
        <div className="relative">
          <div className="w-24 h-24 border-2 border-primary/20 rounded-full animate-ping absolute inset-0" />
          <div className="w-24 h-24 border-4 border-primary border-t-transparent rounded-full animate-spin relative z-10" />
        </div>
        <div className="text-center space-y-2">
          <p className="text-sm font-black text-primary animate-pulse uppercase tracking-[0.4em] italic">Initializing Combat Interface</p>
          <p className="text-[10px] font-bold text-white/20 uppercase">Syncing Neural Link...</p>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-12 w-full max-w-7xl mx-auto gap-8 overflow-hidden">
      
      {/* Premium HUD Header */}
      <div className="glass-panel p-8 rounded-[2.5rem] flex items-center justify-between border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        
        <div className="flex items-center gap-8">
          <Link href="/play" className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center hover:bg-white/5 active:scale-90 transition-all">
            <ChevronLeft className="w-6 h-6 text-white/40" />
          </Link>
          <div className="flex flex-col">
             <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] italic">{mode === 'tournament' ? 'World Cup Final' : 'Combat Sim'}</span>
             <span className="text-2xl font-black italic uppercase tracking-tighter leading-none">Sector {currentQuestionIndex + 1} / {QUESTION_LIMIT}</span>
          </div>
        </div>

        <div className="flex items-center gap-12">
           <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Clock</span>
              <div className={cn(
                "flex items-center gap-2 text-3xl font-black italic transition-all",
                timeLeft < 5 ? "text-destructive animate-pulse" : "text-white"
              )}>
                <span>00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
              </div>
           </div>
           
           <div className="hidden md:flex flex-col items-end">
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Combo</span>
              <span className="text-3xl font-black italic text-secondary tracking-tighter">x{combo.toFixed(1)}</span>
           </div>

           <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Score</span>
              <span className="text-3xl font-black italic text-primary tracking-tighter">{score.toLocaleString()}</span>
           </div>
        </div>
      </div>

      {/* Main Tactical Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center overflow-hidden">
         
         {/* Question Surface */}
         <div className="lg:col-span-7 h-full flex flex-col gap-6">
            <div className="flex-1 glass-panel p-10 lg:p-20 rounded-[4rem] flex flex-col items-center justify-center text-center relative overflow-hidden bg-black/40 border-white/5 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-50" />
              <div className="absolute top-0 right-0 p-12 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                <Target className="w-80 h-80" />
              </div>
              
              <div className="px-6 py-2 rounded-full bg-white/[0.03] border border-white/10 mb-10 flex items-center gap-3">
                {currentQ.type === 'multiple-choice' && <Type className="w-3.5 h-3.5 text-primary" />}
                {currentQ.type === 'word-scramble' && <Puzzle className="w-3.5 h-3.5 text-secondary" />}
                <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">{currentQ.category} // {currentQ.type}</span>
              </div>

              <h3 className={cn(
                "text-3xl lg:text-5xl font-black italic uppercase tracking-tighter leading-tight relative z-10 transition-colors duration-500",
                isCorrect === false && "text-destructive",
                isCorrect === true && "text-primary"
              )}>
                {currentQ.type === 'word-scramble' ? (
                  <div className="space-y-6">
                    <p className="text-xl lg:text-2xl text-white/60 mb-4">{currentQ.question}</p>
                    <span className="text-5xl lg:text-7xl text-primary tracking-[0.2em]">{currentQ.scrambled}</span>
                  </div>
                ) : currentQ.type === 'missing-letters' ? (
                  <div className="space-y-6">
                    <p className="text-xl lg:text-2xl text-white/60 mb-4">{currentQ.question}</p>
                    <span className="text-5xl lg:text-7xl text-primary tracking-[0.1em]">{currentQ.display}</span>
                  </div>
                ) : (
                  currentQ.question
                )}
              </h3>
            </div>

            {/* AI Insight Bar */}
            <div className={cn(
               "glass-panel p-8 rounded-[2rem] transition-all duration-1000 bg-white/[0.01]",
               explanation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"
            )}>
                 <div className="flex items-start gap-8">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                       <Info className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-2">
                       <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.4em] italic">Post-Action Analysis</h4>
                       <p className="text-sm text-white/60 leading-relaxed font-medium italic">{explanation}</p>
                    </div>
                 </div>
            </div>
         </div>

         {/* Answer Interface */}
         <div className="lg:col-span-5 flex flex-col gap-6 h-full justify-center">
            
            {/* Input Types */}
            <div className="flex-1 flex flex-col justify-center">
              {currentQ.type === 'multiple-choice' ? (
                <div className="grid grid-cols-1 gap-4">
                  {currentQ.options?.map((option, i) => {
                    const isSelected = selectedAnswer === option;
                    const isCorrectOption = isSelected && isCorrect === true;
                    const isWrongOption = isSelected && isCorrect === false;
                    const showTruth = isCorrect !== null && option.toUpperCase() === currentQ.correctAnswer.toUpperCase();
                    
                    return (
                      <button 
                        key={i}
                        onClick={() => handleAnswer(option)}
                        disabled={isCorrect !== null}
                        className={cn(
                          "p-8 glass-panel rounded-[2.5rem] text-left transition-all relative flex items-center justify-between group active:scale-[0.98] border-white/5",
                          isSelected && "ring-2 ring-primary/50",
                          isCorrectOption && "bg-primary/10 border-primary/40 text-primary",
                          isWrongOption && "bg-destructive/10 border-destructive/40 text-destructive",
                          showTruth && !isSelected && "bg-primary/5 border-primary/20 text-primary/40"
                        )}
                      >
                        <span className="text-xl font-black italic uppercase tracking-tight">{option}</span>
                        <div className="flex items-center gap-4">
                          {isSelected && isCorrect === true && <CheckCircle2 className="w-8 h-8 text-primary" />}
                          {isSelected && isCorrect === false && <XCircle className="w-8 h-8 text-destructive" />}
                          {showTruth && !isSelected && <CheckCircle2 className="w-6 h-6 text-primary/40" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-8 animate-in slide-in-from-right duration-700">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic ml-2">Neural Input Sequence</label>
                      <Input 
                        value={wordInput}
                        onChange={(e) => setWordInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                        disabled={isCorrect !== null}
                        placeholder="Type Answer..."
                        className="h-24 bg-white/[0.03] border-white/10 rounded-[2.5rem] text-3xl font-black italic uppercase tracking-widest text-center focus:border-primary/50 focus:bg-white/[0.05] transition-all"
                        autoFocus
                      />
                   </div>
                   <button 
                     onClick={() => handleAnswer(wordInput)}
                     disabled={!wordInput || isCorrect !== null}
                     className="w-full h-20 bg-primary text-black font-black uppercase italic tracking-widest rounded-[2rem] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-20"
                   >
                     EXECUTE COMMAND
                   </button>
                </div>
              )}
            </div>

            {/* Tactical Support HUD */}
            <div className="flex justify-center gap-10 mt-8 border-t border-white/5 pt-10">
               {[
                 { icon: Shield, label: 'Guard', color: 'text-secondary' },
                 { icon: Zap, label: 'Blitz', color: 'text-primary' },
                 { icon: SkipForward, label: 'Tactical', color: 'text-orange-500' }
               ].map((pwr, i) => (
                 <button key={i} className="flex flex-col items-center gap-4 group">
                    <div className="w-16 h-16 glass-panel rounded-3xl flex items-center justify-center hover:bg-white/10 transition-all border-white/10 group-active:scale-90 group-hover:border-white/20">
                       <pwr.icon className={cn("w-7 h-7", pwr.color)} />
                    </div>
                    <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em] italic">{pwr.label}</span>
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
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-white/20 font-black italic uppercase tracking-[0.5em] animate-pulse">Syncing...</div>}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}