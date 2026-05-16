"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Terminal, Zap, Loader2, Snowflake, Timer } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";

const QUESTION_LIMIT = 5;

function ArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "practice";
  
  const { addRewards } = useGameData();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<AdaptiveQuizQuestionGenerationOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isTimeFrozen, setIsTimeFrozen] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [wordInput, setWordInput] = useState("");
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setExplanation(null);
    setSelectedAnswer(null);
    setWordInput("");
    setIsCorrect(null);
    setTimeLeft(15);
    setIsTimeFrozen(false);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: 'medium',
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
    if (loading || selectedAnswer || isCorrect !== null || isTimeFrozen) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          handleAnswer(""); // Auto-fail on time out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, selectedAnswer, isCorrect, isTimeFrozen]);

  const handlePowerUpTime = () => {
    if (isCorrect !== null) return;
    setTimeLeft(prev => prev + 10);
  };

  const handleFreeze = () => {
    if (isCorrect !== null || isTimeFrozen) return;
    setIsTimeFrozen(true);
    setTimeout(() => setIsTimeFrozen(false), 5000);
  };

  const handleAnswer = async (answer: string) => {
    if (selectedAnswer !== null || isCorrect !== null || loading) return;
    
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    const normalizedUser = answer.trim().toUpperCase();
    const normalizedCorrect = currentQ.correctAnswer.trim().toUpperCase();
    const correct = normalizedUser === normalizedCorrect && answer.trim() !== "";
    
    setSelectedAnswer(answer);
    setIsCorrect(correct);
    
    if (correct) {
      const points = 250 + (timeLeft * 10);
      setScore(prev => prev + points);
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "TIME EXPIRED",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`The correct answer is: "${currentQ.correctAnswer}"`);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        addRewards({ xp: score + 500, coins: Math.floor(score / 2), passXp: 150 });
        router.push(`/results?score=${score}&mode=${mode}`);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 4000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-black">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <p className="mt-6 text-[11px] font-mono text-primary/60 uppercase tracking-[0.6em] animate-pulse">CONNECTING_NODE...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      
      {/* ARENA HEADER */}
      <div className="p-4 md:p-6 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/play" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-destructive hover:text-white transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col">
            <span className="text-[9px] font-mono text-primary/60 uppercase">NODE {currentQuestionIndex + 1} OF 5</span>
            <h1 className="text-xl text-impact text-white">ARENA_SESSION</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
           <div className={cn(
             "flex items-center gap-3 px-6 py-2 rounded-2xl border-2 transition-all font-mono shadow-xl",
             timeLeft < 5 ? "text-destructive border-destructive animate-pulse" : "text-primary border-primary/20",
             isTimeFrozen && "text-secondary border-secondary animate-pulse scale-105"
           )}>
             {isTimeFrozen ? <Snowflake className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
             <span className="text-2xl font-black italic">{timeLeft}S</span>
           </div>
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 md:py-16 flex flex-col gap-6 md:gap-10 justify-center">
        
        {/* QUESTION PANEL */}
        <div className="hud-glass p-8 md:p-20 rounded-[2.5rem] border border-white/10 relative overflow-hidden bg-primary/5 min-h-[320px] flex items-center justify-center shadow-2xl">
          <div className="absolute top-6 left-8 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary/40" />
            <span className="text-[9px] font-mono text-primary/40 uppercase italic tracking-widest">{currentQ.type}</span>
          </div>

          <div className="w-full text-center space-y-8 md:space-y-12">
             {currentQ.type === 'word-scramble' ? (
                <div className="space-y-6">
                  <p className="text-[11px] font-mono uppercase text-primary/60 tracking-[0.4em]">DECRYPT_THIS_NODE</p>
                  <h2 className="text-5xl md:text-8xl text-impact text-primary tracking-normal animate-in zoom-in duration-500 glow-text-primary">
                    {currentQ.scrambled}
                  </h2>
                </div>
             ) : currentQ.type === 'missing-letters' ? (
                <div className="space-y-6">
                  <p className="text-[11px] font-mono uppercase text-primary/60 tracking-[0.4em]">REPAIR_DATA_STREAM</p>
                  <h2 className="text-5xl md:text-8xl text-impact text-primary tracking-[0.2em] animate-in zoom-in duration-500 glow-text-primary">
                    {currentQ.display}
                  </h2>
                </div>
             ) : currentQ.type === 'emoji-clue' ? (
                <div className="space-y-8">
                  <p className="text-[11px] font-mono uppercase text-primary/60 tracking-[0.4em]">VISUAL_DECRYPTION</p>
                  <div className="text-7xl md:text-9xl animate-bounce drop-shadow-[0_0_30px_rgba(230,255,0,0.3)]">
                    {currentQ.question}
                  </div>
                </div>
             ) : (
                <h2 className="text-3xl md:text-6xl text-impact text-white leading-tight animate-in slide-in-from-bottom-6 duration-500">
                  {currentQ.question}
                </h2>
             )}
          </div>
        </div>

        {/* FEEDBACK TERMINAL */}
        <div className="min-h-[100px] flex items-center justify-center">
          {explanation ? (
            <div className="hud-glass p-6 md:p-8 rounded-[2rem] border border-secondary/20 bg-secondary/5 flex items-start gap-6 animate-in slide-in-from-bottom-4 duration-300 w-full">
              <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center shrink-0 shadow-lg">
                <Lightbulb className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <p className="text-[9px] font-mono text-secondary uppercase tracking-widest">NEURAL_ANALYSIS</p>
                <p className="text-base md:text-xl font-bold text-white italic leading-snug">{explanation}</p>
              </div>
            </div>
          ) : isCorrect === false ? (
            <div className="flex items-center gap-3 text-destructive animate-bounce">
              <XCircle className="w-8 h-8" />
              <span className="text-2xl text-impact">FAILED_LINK</span>
            </div>
          ) : isCorrect === true ? (
            <div className="flex items-center gap-3 text-primary animate-pulse">
              <CheckCircle2 className="w-8 h-8" />
              <span className="text-2xl text-impact">SYNC_COMPLETE</span>
            </div>
          ) : null}
        </div>

        {/* INTERACTIVE INPUTS */}
        <div className="space-y-4">
          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQ.options?.map((option, i) => {
                const isSelected = selectedAnswer === option;
                const showCorrect = isCorrect !== null && option.toUpperCase() === currentQ.correctAnswer.toUpperCase();
                const showWrong = isSelected && isCorrect === false;
                
                return (
                  <button 
                    key={i}
                    onClick={() => handleAnswer(option)}
                    disabled={isCorrect !== null}
                    className={cn(
                      "hud-glass p-8 md:p-10 rounded-[1.8rem] text-left transition-all border-2 flex items-center justify-between group overflow-hidden",
                      !isSelected && !showCorrect && "border-white/5 hover:border-primary/40 hover:scale-[1.02]",
                      showCorrect && "bg-primary/20 border-primary text-primary scale-[1.03] shadow-[0_0_40px_rgba(230,255,0,0.2)]",
                      showWrong && "bg-destructive/20 border-destructive text-destructive"
                    )}
                  >
                    <span className="text-2xl md:text-3xl text-impact">{option}</span>
                    {showCorrect && <CheckCircle2 className="w-8 h-8 animate-in zoom-in" />}
                    {showWrong && <XCircle className="w-8 h-8 animate-in zoom-in" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-4 max-w-2xl mx-auto w-full">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="INPUT_DECRYPTION_STRING..."
                className="h-20 md:h-24 text-3xl md:text-5xl text-center bg-black/60 border-2 border-white/10 text-white focus:border-primary text-impact rounded-[2rem] shadow-2xl"
                autoFocus
              />
              <button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput.trim() || isCorrect !== null}
                className="h-16 md:h-20 w-full rounded-[1.8rem] bg-primary text-black text-impact text-2xl tracking-widest hover:scale-[1.02] active:scale-[0.98] disabled:opacity-20 transition-all shadow-[0_0_50px_rgba(230,255,0,0.3)]"
              >
                SUBMIT_LINK
              </button>
            </div>
          )}
        </div>

        {/* POWER-UP TERMINAL */}
        <div className="flex justify-center items-center gap-6 mt-6">
           <button 
             onClick={handleFreeze}
             disabled={isCorrect !== null || isTimeFrozen}
             className="flex flex-col items-center gap-2 group disabled:opacity-30 transition-all hover:scale-110"
           >
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 border-2 border-secondary/20 flex items-center justify-center group-hover:bg-secondary group-hover:text-black shadow-xl">
                <Snowflake className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono uppercase text-secondary tracking-widest">FREEZE</span>
           </button>
           <button 
             onClick={handlePowerUpTime}
             disabled={isCorrect !== null}
             className="flex flex-col items-center gap-2 group disabled:opacity-30 transition-all hover:scale-110"
           >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black shadow-xl">
                <Timer className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono uppercase text-primary tracking-widest">+10S_SYNC</span>
           </button>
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
