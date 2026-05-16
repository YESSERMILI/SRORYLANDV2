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
    setTimeLeft(prev => prev + 10);
  };

  const handleFreeze = () => {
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
        userAnswer: answer || "Time Up",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`The correct answer is: "${currentQ.correctAnswer}"`);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        addRewards({ xp: score + 500, coins: Math.floor(score / 2) });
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
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="mt-4 text-[10px] font-mono text-primary/40 uppercase tracking-[0.4em] animate-pulse">Loading Question...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      
      {/* ARENA HEADER */}
      <div className="p-4 md:p-6 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link href="/play" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex flex-col">
            <span className="text-[8px] font-mono text-primary/60 uppercase">Question {currentQuestionIndex + 1} of 5</span>
            <h1 className="text-lg font-black italic uppercase text-white tracking-tight">ARENA</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <div className={cn(
             "flex items-center gap-2 px-4 py-2 rounded-xl border transition-all font-mono",
             timeLeft < 5 ? "text-destructive border-destructive animate-pulse" : "text-primary border-primary/20",
             isTimeFrozen && "text-secondary border-secondary animate-pulse"
           )}>
             {isTimeFrozen ? <Snowflake className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
             <span className="text-lg font-black">{timeLeft}s</span>
           </div>
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 md:py-12 flex flex-col gap-6 md:gap-8 justify-center">
        
        {/* QUESTION PANEL */}
        <div className="hud-glass p-8 md:p-16 rounded-3xl border border-white/10 relative overflow-hidden bg-primary/5 min-h-[300px] flex items-center justify-center">
          <div className="absolute top-4 left-6 flex items-center gap-2">
            <Terminal className="w-3 h-3 text-primary/40" />
            <span className="text-[8px] font-mono text-primary/40 uppercase italic">{currentQ.type}</span>
          </div>

          <div className="w-full text-center space-y-6 md:space-y-10">
             {currentQ.type === 'word-scramble' ? (
                <div className="space-y-4">
                  <p className="text-[10px] font-mono uppercase text-primary/60">Unscramble this word</p>
                  <h2 className="text-4xl md:text-7xl font-black italic uppercase text-primary tracking-tighter animate-in zoom-in duration-500">
                    {currentQ.scrambled}
                  </h2>
                </div>
             ) : currentQ.type === 'missing-letters' ? (
                <div className="space-y-4">
                  <p className="text-[10px] font-mono uppercase text-primary/60">Complete the word</p>
                  <h2 className="text-4xl md:text-7xl font-black italic uppercase text-primary tracking-[0.1em] animate-in zoom-in duration-500">
                    {currentQ.display}
                  </h2>
                </div>
             ) : currentQ.type === 'emoji-clue' ? (
                <div className="space-y-6">
                  <p className="text-[10px] font-mono uppercase text-primary/60">Guess the emoji sequence</p>
                  <div className="text-6xl md:text-8xl animate-bounce">
                    {currentQ.question}
                  </div>
                </div>
             ) : (
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-black italic uppercase text-white leading-tight tracking-tighter animate-in slide-in-from-bottom-4 duration-500">
                  {currentQ.question}
                </h2>
             )}
          </div>
        </div>

        {/* EXPLANATION */}
        <div className="min-h-[80px]">
          {explanation && (
            <div className="hud-glass p-5 md:p-6 rounded-2xl border border-secondary/20 bg-secondary/5 flex items-start gap-4 animate-in slide-in-from-bottom-2 duration-300">
              <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5 text-secondary" />
              </div>
              <div className="space-y-0.5">
                <p className="text-[8px] font-mono text-secondary uppercase">Analysis</p>
                <p className="text-sm md:text-base font-bold text-white/90 italic leading-relaxed">{explanation}</p>
              </div>
            </div>
          )}
        </div>

        {/* INPUTS */}
        <div className="space-y-4">
          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                      "hud-glass p-6 md:p-8 rounded-2xl text-left transition-all border-2 flex items-center justify-between group",
                      !isSelected && !showCorrect && "border-white/5 hover:border-primary/40",
                      showCorrect && "bg-accent/10 border-accent text-accent",
                      showWrong && "bg-destructive/10 border-destructive text-destructive"
                    )}
                  >
                    <span className="text-lg md:text-xl font-black italic uppercase tracking-tight">{option}</span>
                    {showCorrect && <CheckCircle2 className="w-6 h-6" />}
                    {showWrong && <XCircle className="w-6 h-6" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-3 max-w-xl mx-auto w-full">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="TYPE YOUR ANSWER..."
                className="h-16 md:h-20 text-xl md:text-3xl text-center bg-black/40 border-2 border-white/10 text-white focus:border-primary font-black italic uppercase tracking-tight rounded-2xl"
                autoFocus
              />
              <button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput.trim() || isCorrect !== null}
                className="h-14 md:h-16 w-full rounded-2xl bg-primary text-black font-black italic uppercase text-lg tracking-widest hover:scale-[1.01] active:scale-[0.99] disabled:opacity-20 transition-all shadow-xl"
              >
                SUBMIT
              </button>
            </div>
          )}
        </div>

        {/* POWER UPS */}
        <div className="flex justify-center items-center gap-4 mt-4">
           <button 
             onClick={handleFreeze}
             disabled={isCorrect !== null || isTimeFrozen}
             className="flex flex-col items-center gap-1 group disabled:opacity-30"
           >
              <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center group-hover:bg-secondary group-hover:text-black transition-all">
                <Snowflake className="w-5 h-5" />
              </div>
              <span className="text-[7px] font-mono uppercase text-secondary">Freeze</span>
           </button>
           <button 
             onClick={handlePowerUpTime}
             disabled={isCorrect !== null}
             className="flex flex-col items-center gap-1 group disabled:opacity-30"
           >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">
                <Timer className="w-5 h-5" />
              </div>
              <span className="text-[7px] font-mono uppercase text-primary">+10 Sec</span>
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