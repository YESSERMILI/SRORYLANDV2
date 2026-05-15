"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, Zap, CheckCircle2, XCircle, Target, Send } from "lucide-react";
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
      setExplanation(`SYSTEM_LOG: Correct answer was "${currentQ.correctAnswer}"`);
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
    }, 4500);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-8">
        <div className="w-16 h-16 border-4 border-t-primary border-white/5 rounded-full animate-spin relative">
           <div className="absolute inset-4 bg-primary/20 rounded-full animate-pulse" />
        </div>
        <p className="text-xs font-black uppercase tracking-[0.5em] text-primary animate-pulse italic">SYNCING_ARENA_DATA...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-12 w-full max-w-6xl mx-auto gap-8 overflow-y-auto no-scrollbar pb-32">
      
      {/* HUD Header */}
      <div className="flex items-center justify-between p-4 glass-panel rounded-2xl relative overflow-hidden border-white/5">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" />
        <Link href="/play" className="p-2 hover:bg-white/5 transition-all rounded-xl">
          <ChevronLeft className="w-6 h-6 text-white/30" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 mb-1">ARENA_PROTOCOL</span>
          <span className="text-lg font-black text-white italic leading-none">
            0{currentQuestionIndex + 1} / 0{QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-3 px-5 py-2 glass-panel rounded-xl transition-all duration-300 font-black italic",
          timeLeft < 4 ? "border-destructive text-destructive bg-destructive/10 animate-pulse" : "border-primary/20 text-primary bg-primary/5"
        )}>
          <Clock className="w-4 h-4" />
          <span className="text-base tracking-tighter">{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        {/* Arena Visualization Area */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-10 lg:p-20 glass-panel rounded-[3rem] border-white/5 relative overflow-hidden group min-h-[400px] lg:min-h-[480px]">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] pointer-events-none" />
          
          <div className="flex items-center gap-3 px-4 py-1.5 glass-panel rounded-full border-primary/20 bg-primary/5 mb-10 shadow-inner">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] italic leading-none">{currentQ.category}</span>
          </div>
          
          <div className="max-w-4xl">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-8">
                <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.5em] italic leading-none">DECRYPT_STRING:</p>
                <span className="text-6xl lg:text-9xl font-black text-white tracking-[0.2em] block italic drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">{currentQ.scrambled}</span>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-8">
                <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.5em] italic leading-none">COMPLETE_PATTERN:</p>
                <span className="text-6xl lg:text-9xl font-black text-white tracking-[0.2em] block italic drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">{currentQ.display}</span>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-8">
                <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.5em] italic leading-none">VISUAL_DECODE:</p>
                <span className="text-8xl lg:text-[10rem] block leading-none filter drop-shadow-xl">{currentQ.question}</span>
              </div>
            ) : (
              <h2 className="text-3xl lg:text-7xl font-black tracking-tighter leading-[0.9] italic text-white uppercase max-w-4xl mx-auto drop-shadow-sm">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Dynamic Action Console */}
        <div className="flex flex-col gap-6">
          {explanation && (
            <div className="p-6 glass-panel rounded-2xl border-l-4 border-primary flex items-start gap-5 animate-in slide-in-from-left-6 bg-black/60 shadow-xl">
              <Zap className="w-6 h-6 text-primary shrink-0 mt-1" />
              <p className="text-sm lg:text-base text-white/70 leading-relaxed font-black italic uppercase tracking-tight">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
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
                      "p-6 lg:p-10 text-left glass-panel rounded-[2rem] transition-all font-black text-xl italic uppercase tracking-tighter relative flex items-center justify-between group overflow-hidden",
                      !isSelected && !showTruth && "border-white/5 bg-white/5 hover:border-primary/50",
                      isCorrectOption && "border-primary bg-primary/10 text-primary shadow-[0_0_30px_rgba(16,185,129,0.2)]",
                      isWrongOption && "border-destructive bg-destructive/10 text-destructive",
                      showTruth && !isSelected && "border-primary/40 bg-black text-primary/70"
                    )}
                  >
                    <span className="truncate pr-6">{option}</span>
                    {isSelected && isCorrect === true && <CheckCircle2 className="w-7 h-7" />}
                    {isSelected && isCorrect === false && <XCircle className="w-7 h-7" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-4 pb-12">
              <div className="relative group">
                <Input 
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                  disabled={isCorrect !== null}
                  placeholder="AWAITING_INPUT_DATA..."
                  className="h-20 lg:h-28 text-4xl lg:text-7xl font-black text-center rounded-[2rem] border-white/10 bg-black/60 focus:border-primary text-white italic placeholder:text-white/5 shadow-inner"
                  autoFocus
                />
              </div>
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-16 lg:h-20 rounded-[1.5rem] text-lg font-black uppercase italic tracking-[0.3em] bg-primary text-black hover:bg-white transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)]"
              >
                EXECUTE_SYNC <Send className="w-5 h-5 ml-3" />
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
