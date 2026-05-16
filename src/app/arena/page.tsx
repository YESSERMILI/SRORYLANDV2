"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Cpu, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { GameButton } from "@/components/game/GameButton";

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
    if (loading || selectedAnswer || isCorrect !== null) {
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
  }, [loading, selectedAnswer, isCorrect]);

  useEffect(() => {
    if (timeLeft === 0 && !selectedAnswer && !loading && isCorrect === null) {
      handleAnswer("");
    }
  }, [timeLeft, selectedAnswer, loading, isCorrect]);

  const handleAnswer = async (answer: string) => {
    if (selectedAnswer !== null || isCorrect !== null || loading) return;
    
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    const normalizedUser = answer.trim().toUpperCase();
    const normalizedCorrect = currentQ.correctAnswer.trim().toUpperCase();
    const correct = normalizedUser === normalizedCorrect;
    
    setSelectedAnswer(answer);
    setIsCorrect(correct);
    
    if (correct) {
      setScore(prev => prev + 250 + (timeLeft * 10));
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "TIME OUT",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`CORRECT ANSWER: "${currentQ.correctAnswer}".`);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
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
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-16 bg-black">
        <div className="w-32 h-32 bento-card border-primary/40 bg-primary/10 flex items-center justify-center animate-float glow-primary border-4">
           <Cpu className="w-16 h-16 text-primary" />
        </div>
        <p className="text-2xl font-black uppercase tracking-[1em] text-primary italic animate-pulse">CONNECTING_ARENA...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-black">
      
      {/* HUD HEADER */}
      <div className="p-8 lg:p-12 flex items-center justify-between sticky top-0 z-50 bg-black/95 backdrop-blur-2xl border-b-4 border-white/5">
        <div className="flex items-center gap-10">
          <Link href="/play" className="w-16 h-16 bento-card flex items-center justify-center hover:bg-white hover:text-black transition-all border-2">
            <ChevronLeft className="w-8 h-8" />
          </Link>
          <div className="flex flex-col">
            <span className="text-technical text-primary italic mb-2">MISSION_LEVEL_{currentQuestionIndex + 1}</span>
            <span className="text-4xl text-impact text-white leading-none tracking-tight">TACTICAL STATUS</span>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-6 px-10 py-5 bento-card font-black text-3xl transition-all italic border-4",
          timeLeft < 5 ? "text-destructive bg-destructive/10 border-destructive/40" : "text-primary bg-primary/10 border-primary/40"
        )}>
          <Clock className="w-8 h-8" />
          <span>{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col p-8 lg:p-16 gap-16 max-w-6xl mx-auto w-full items-center justify-center">
        {/* QUESTION TERMINAL */}
        <div className="w-full bento-card bg-zinc-900/40 p-16 lg:p-24 flex flex-col items-center justify-center text-center relative border-4 border-white/5 animate-in zoom-in duration-700">
          <div className="absolute top-10 left-10 flex gap-4 items-center opacity-30">
             <Terminal className="w-6 h-6 text-primary" />
             <span className="text-technical text-white uppercase italic tracking-[0.6em]">{currentQ.type}</span>
          </div>
          
          <div className="px-8 py-3 bento-card border-primary/40 bg-primary/5 mb-12">
            <span className="text-technical text-primary italic uppercase">{currentQ.category}</span>
          </div>
          
          <div className="w-full relative z-10">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-8">
                <p className="text-technical text-white/40 italic uppercase">UNSCRAMBLE_NODE</p>
                <h2 className="text-7xl lg:text-9xl text-impact text-primary glow-primary tracking-tighter leading-[0.85]">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-8">
                <p className="text-technical text-white/40 italic uppercase">FILL_BLANKS_NODE</p>
                <h2 className="text-7xl lg:text-9xl text-impact text-primary glow-primary tracking-[0.2em] leading-[0.85]">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-12">
                <p className="text-technical text-white/40 italic uppercase">VISUAL_DECRYPTION</p>
                <div className="text-8xl lg:text-[10rem] filter drop-shadow-[0_0_40px_rgba(163,255,0,0.6)]">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-5xl lg:text-8xl text-impact leading-[0.9] text-white text-balance italic tracking-tighter">
                {currentQ.question}
              </h2>
            )}
          </div>
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-primary/10 blur-[150px] pointer-events-none" />
        </div>

        {/* RESPONSE AREA */}
        <div className="w-full space-y-12 animate-in slide-in-from-bottom-12 duration-700">
          {explanation && (
            <div className="bento-card bg-secondary/10 p-10 flex items-start gap-8 border-4 border-secondary/40 glow-secondary">
              <Lightbulb className="w-10 h-10 text-secondary shrink-0 mt-1" />
              <div className="space-y-3">
                <p className="text-technical text-secondary italic uppercase tracking-[0.5em]">MISSION_FEEDBACK</p>
                <p className="text-2xl font-black text-white uppercase italic leading-tight">{explanation}</p>
              </div>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                      "p-12 text-left bento-card font-black italic uppercase text-3xl transition-all group flex items-center justify-between border-4",
                      !isSelected && !showCorrect && "bg-white/5 border-white/10 hover:border-primary hover:text-primary",
                      showCorrect && "bg-primary border-primary text-black",
                      showWrong && "bg-destructive border-destructive text-white"
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect && <CheckCircle2 className="w-10 h-10" />}
                    {showWrong && <XCircle className="w-10 h-10" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="TYPE_RESPONSE_HERE..."
                className="h-32 text-6xl text-impact text-center border-4 border-white/10 bg-zinc-900/60 text-white focus:border-primary uppercase rounded-none px-12"
                autoFocus
              />
              <GameButton 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="w-full h-28 text-3xl"
                variant="primary"
                glow
              >
                SUBMIT ANSWER
              </GameButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ArenaPage() {
  return (
    <SceneContainer className="bg-black">
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}