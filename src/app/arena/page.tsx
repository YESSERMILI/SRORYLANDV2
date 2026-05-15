"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft, Info, Target, Type, Puzzle } from "lucide-react";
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
    setTimeLeft(mode === 'tournament' ? 10 : 15);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: mode === 'tournament' ? 'hard' : (streak > 3 ? 'hard' : 'medium'),
        previousQuestions: questions.map(q => q.question),
        mode: mode as any
      });
      setQuestions(prev => [...prev, res]);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching question:", err);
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
      const bonus = timeLeft * 10;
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
           xp: score + (mode === 'tournament' ? 400 : 200),
           coins: Math.floor(score / 4),
           boxes: score > 1200 ? 1 : 0
        };
        addRewards(finalRewards);
        router.push(`/results?score=${score}&mode=${mode}`);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 3000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <div className="text-center">
          <p className="text-sm font-bold text-primary uppercase tracking-widest animate-pulse">Loading Question...</p>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-12 w-full max-w-6xl mx-auto gap-8 overflow-hidden">
      
      {/* Quiz Header */}
      <div className="glass-panel p-6 rounded-3xl flex items-center justify-between border-white/10 shadow-xl">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-10 h-10 glass-panel rounded-xl flex items-center justify-center hover:bg-white/5 active:scale-90">
            <ChevronLeft className="w-5 h-5 text-white/40" />
          </Link>
          <div className="flex flex-col">
             <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{mode === 'tournament' ? 'Tournament Match' : 'Quiz Session'}</span>
             <span className="text-xl font-bold">Round {currentQuestionIndex + 1} / {QUESTION_LIMIT}</span>
          </div>
        </div>

        <div className="flex items-center gap-8">
           <div className="flex flex-col items-center">
              <span className="text-[9px] font-bold text-white/20 uppercase">Timer</span>
              <div className={cn(
                "text-2xl font-bold transition-all",
                timeLeft < 5 ? "text-destructive" : "text-white"
              )}>
                00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
              </div>
           </div>
           
           <div className="flex flex-col items-end">
              <span className="text-[9px] font-bold text-white/20 uppercase">Score</span>
              <span className="text-2xl font-bold text-primary">{score.toLocaleString()}</span>
           </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
         
         <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex-1 min-h-[300px] glass-panel p-10 lg:p-16 rounded-[2.5rem] flex flex-col items-center justify-center text-center relative overflow-hidden bg-black/20">
              <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none">
                <Target className="w-64 h-64" />
              </div>
              
              <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 flex items-center gap-2">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{currentQ.category}</span>
              </div>

              <h3 className={cn(
                "text-2xl lg:text-4xl font-bold leading-tight transition-colors duration-500",
                isCorrect === false && "text-destructive",
                isCorrect === true && "text-primary"
              )}>
                {currentQ.type === 'word-scramble' ? (
                  <div className="space-y-6">
                    <p className="text-lg text-white/60">{currentQ.question}</p>
                    <span className="text-4xl lg:text-6xl text-primary tracking-widest uppercase font-black">{currentQ.scrambled}</span>
                  </div>
                ) : currentQ.type === 'missing-letters' ? (
                  <div className="space-y-6">
                    <p className="text-lg text-white/60">{currentQ.question}</p>
                    <span className="text-4xl lg:text-6xl text-primary tracking-wider font-black">{currentQ.display}</span>
                  </div>
                ) : (
                  currentQ.question
                )}
              </h3>
            </div>

            <div className={cn(
               "glass-panel p-6 rounded-2xl transition-all duration-700 bg-white/[0.02]",
               explanation ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
            )}>
                 <div className="flex items-start gap-5">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                       <Info className="w-5 h-5 text-primary" />
                    </div>
                    <div className="space-y-1">
                       <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest">Answer Explanation</h4>
                       <p className="text-sm text-white/60 leading-relaxed">{explanation}</p>
                    </div>
                 </div>
            </div>
         </div>

         <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex-1 flex flex-col justify-start">
              {currentQ.type === 'multiple-choice' ? (
                <div className="grid grid-cols-1 gap-3">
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
                          "p-6 glass-panel rounded-2xl text-left transition-all relative flex items-center justify-between border-white/5",
                          isSelected && "ring-2 ring-primary/50",
                          isCorrectOption && "bg-primary/10 border-primary/40 text-primary",
                          isWrongOption && "bg-destructive/10 border-destructive/40 text-destructive",
                          showTruth && !isSelected && "bg-primary/5 border-primary/20 text-primary/40"
                        )}
                      >
                        <span className="text-lg font-bold">{option}</span>
                        {isSelected && isCorrect === true && <CheckCircle2 className="w-6 h-6 text-primary" />}
                        {isSelected && isCorrect === false && <XCircle className="w-6 h-6 text-destructive" />}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/20 ml-2">Type your answer</label>
                      <Input 
                        value={wordInput}
                        onChange={(e) => setWordInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                        disabled={isCorrect !== null}
                        placeholder="Enter word..."
                        className="h-20 bg-white/[0.03] border-white/10 rounded-2xl text-2xl font-bold uppercase text-center focus:border-primary/50 transition-all"
                        autoFocus
                      />
                   </div>
                   <button 
                     onClick={() => handleAnswer(wordInput)}
                     disabled={!wordInput || isCorrect !== null}
                     className="w-full h-16 bg-primary text-white font-bold uppercase tracking-widest rounded-2xl hover:bg-primary/90 transition-all disabled:opacity-20"
                   >
                     Submit Answer
                   </button>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-6 mt-6 border-t border-white/5 pt-6">
               {[
                 { icon: Shield, label: 'Safety', color: 'text-secondary' },
                 { icon: Zap, label: 'Bonus', color: 'text-primary' },
                 { icon: SkipForward, label: 'Skip', color: 'text-orange-400' }
               ].map((pwr, i) => (
                 <button key={i} className="flex flex-col items-center gap-2 group">
                    <div className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center border-white/10 hover:bg-white/10 transition-all">
                       <pwr.icon className={cn("w-5 h-5", pwr.color)} />
                    </div>
                    <span className="text-[8px] font-bold text-white/20 uppercase tracking-widest">{pwr.label}</span>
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
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-white/20 font-bold uppercase tracking-widest animate-pulse">Initializing...</div>}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}