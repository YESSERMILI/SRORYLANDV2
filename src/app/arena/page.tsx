
"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, Info, Activity, CheckCircle2, XCircle, Target, Send, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const QUESTION_LIMIT = 5;

function ArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "casual";
  const tournamentId = searchParams.get("id");
  
  const { addRewards, recordTournamentScore } = useGameData();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<AdaptiveQuizQuestionGenerationOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(mode === 'tournament' ? 8 : 12);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [wordInput, setWordInput] = useState("");
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setExplanation(null);
    setSelectedAnswer(null);
    setWordInput("");
    setIsCorrect(null);
    setTimeLeft(mode === 'tournament' ? 8 : 12);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: mode === 'tournament' ? 'hard' : 'medium',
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
      setScore(prev => prev + 250 + (timeLeft * 25));
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "EXPIRED",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`CORRECT_RESPONSE: "${currentQ.correctAnswer}"`);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        if (mode === 'tournament' && tournamentId) {
          recordTournamentScore(parseInt(tournamentId), score);
        }
        addRewards({
           xp: score + 500,
           coins: Math.floor(score / 2),
        });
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
        <div className="w-12 h-12 border-t-2 border-primary animate-spin relative">
           <div className="absolute inset-3 bg-primary/20 animate-pulse" />
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary animate-pulse italic">SYNCING_DATA...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col p-4 lg:p-8 w-full max-w-5xl mx-auto gap-6 overflow-y-auto no-scrollbar pb-32">
      
      {/* Tactical Header - Refined Size */}
      <div className="flex items-center justify-between p-3 bg-black/60 border border-white/10 relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
        <Link href="/play" className="p-1.5 hover:bg-white/5 transition-all">
          <ChevronLeft className="w-5 h-5 text-white/30" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20 mb-0.5">PROTOCOL</span>
          <span className="text-xs font-black text-white italic">
            0{currentQuestionIndex + 1} / 0{QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-4 py-1.5 border transition-all duration-300 font-black italic",
          timeLeft < 4 ? "border-destructive text-destructive bg-destructive/10 animate-pulse" : "border-primary/40 text-primary bg-primary/5"
        )}>
          <Clock className="w-3.5 h-3.5" />
          <span className="text-sm tracking-tighter">{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-5">
        {/* Kinetic Arena Area - Refined Text Sizes */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 lg:p-16 border border-white/5 bg-black/40 relative overflow-hidden group min-h-[350px] lg:min-h-[420px]">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 blur-[100px] pointer-events-none" />
          
          <div className="flex items-center gap-2 px-3 py-1 border border-primary/20 bg-primary/5 mb-8">
            <Target className="w-3.5 h-3.5 text-primary" />
            <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em] italic">{currentQ.category}</span>
          </div>
          
          <div className="max-w-3xl">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-[9px] text-white/30 font-black uppercase tracking-[0.4em] italic">UNSCRAMBLE:</p>
                <span className="text-5xl lg:text-8xl font-black text-white tracking-[0.15em] block italic drop-shadow-md">{currentQ.scrambled}</span>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-[9px] text-white/30 font-black uppercase tracking-[0.4em] italic">COMPLETE:</p>
                <span className="text-5xl lg:text-8xl font-black text-white tracking-[0.15em] block italic drop-shadow-md">{currentQ.display}</span>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-6">
                <p className="text-[9px] text-white/30 font-black uppercase tracking-[0.4em] italic">DECODE:</p>
                <span className="text-7xl lg:text-9xl block leading-none">{currentQ.question}</span>
              </div>
            ) : (
              <h2 className="text-2xl lg:text-6xl font-black tracking-tighter leading-[1] italic text-white uppercase max-w-3xl mx-auto">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Dynamic Action Console - Refined Spacing */}
        <div className="flex flex-col gap-4">
          {explanation && (
            <div className="p-4 bg-black/60 border-l-3 border-primary flex items-start gap-4 animate-in slide-in-from-left-4">
              <Zap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs lg:text-sm text-white/70 leading-relaxed font-black italic uppercase tracking-tight">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-8">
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
                      "p-5 lg:p-7 text-left border transition-all font-black text-lg italic uppercase tracking-tighter relative flex items-center justify-between group",
                      !isSelected && !showTruth && "border-white/5 bg-white/5 hover:border-primary",
                      isCorrectOption && "border-primary bg-primary/10 text-primary shadow-[0_0_20px_rgba(16,185,129,0.1)]",
                      isWrongOption && "border-destructive bg-destructive/10 text-destructive",
                      showTruth && !isSelected && "border-primary/40 bg-black text-primary/60"
                    )}
                  >
                    <span className="truncate pr-4">{option}</span>
                    {isSelected && isCorrect === true && <CheckCircle2 className="w-5 h-5" />}
                    {isSelected && isCorrect === false && <XCircle className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-3 pb-8">
              <div className="relative group">
                <Input 
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                  disabled={isCorrect !== null}
                  placeholder="ENTER_DATA..."
                  className="h-16 lg:h-20 text-3xl lg:text-5xl font-black text-center rounded-none border-white/10 bg-black/40 focus:border-primary text-white italic placeholder:text-white/5"
                  autoFocus
                />
              </div>
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-14 lg:h-16 rounded-none text-base font-black uppercase italic tracking-[0.2em] bg-primary text-black hover:bg-white transition-all shadow-xl"
              >
                EXECUTE <Send className="w-4 h-4 ml-2" />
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
    <SceneContainer>
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}
