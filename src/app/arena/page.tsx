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
    }, 4000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-10 bg-background">
        <div className="w-24 h-24 bento-card border-primary/40 bg-primary/10 flex items-center justify-center animate-float glow-primary">
           <Cpu className="w-12 h-12 text-primary" />
        </div>
        <p className="text-xl font-black uppercase tracking-[0.5em] text-primary italic animate-pulse">CONNECTING_ARENA</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background">
      
      {/* HUD HEADER */}
      <div className="p-6 lg:p-10 flex items-center justify-between sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-12 h-12 bento-card flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col">
            <span className="text-technical text-primary italic leading-none mb-1 uppercase">LEVEL_{currentQuestionIndex + 1}</span>
            <span className="text-2xl text-impact text-white leading-none tracking-tight">MISSION STATUS</span>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-4 px-6 py-3 bento-card font-black text-lg transition-all italic border-white/10",
          timeLeft < 5 ? "text-destructive bg-destructive/10 border-destructive/20" : "text-primary bg-primary/10 border-primary/20"
        )}>
          <Clock className="w-5 h-5" />
          <span>{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col p-6 lg:p-12 gap-10 max-w-5xl mx-auto w-full items-center justify-center">
        {/* QUESTION TACTICAL TERMINAL */}
        <div className="w-full bento-card bg-zinc-900/60 p-12 lg:p-20 flex flex-col items-center justify-center text-center relative border-white/5 animate-in zoom-in duration-700 overflow-hidden">
          <div className="absolute top-8 left-8 flex gap-3 items-center opacity-30">
             <Terminal className="w-5 h-5 text-primary" />
             <span className="text-technical text-white uppercase italic tracking-widest">{currentQ.type}</span>
          </div>
          
          <div className="px-6 py-1.5 modular-border border-white/20 bg-white/5 mb-10">
            <span className="text-technical text-primary italic uppercase">{currentQ.category}</span>
          </div>
          
          <div className="w-full relative z-10">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-technical text-white/40 italic uppercase">UNSCRAMBLE_NODE</p>
                <h2 className="text-6xl lg:text-8xl text-impact text-primary glow-primary tracking-tighter leading-none">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-technical text-white/40 italic uppercase">FILL_BLANKS_NODE</p>
                <h2 className="text-6xl lg:text-8xl text-impact text-primary glow-primary tracking-[0.2em] leading-none">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-10">
                <p className="text-technical text-white/40 italic uppercase">VISUAL_DECRYPTION</p>
                <div className="text-8xl lg:text-9xl filter drop-shadow-[0_0_30px_rgba(163,255,0,0.5)]">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-4xl lg:text-6xl text-impact leading-tight text-white text-balance italic tracking-tighter">
                {currentQ.question}
              </h2>
            )}
          </div>
          <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-primary/10 blur-[100px] pointer-events-none" />
        </div>

        {/* INTERACTION AREA */}
        <div className="w-full space-y-8 animate-in slide-in-from-bottom-8 duration-700">
          {explanation && (
            <div className="bento-card bg-secondary/10 p-8 flex items-start gap-6 border-secondary/20 glow-secondary">
              <Lightbulb className="w-8 h-8 text-secondary shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="text-technical text-secondary italic uppercase tracking-widest">FEEDBACK_LOG</p>
                <p className="text-xl font-black text-white uppercase italic leading-tight">{explanation}</p>
              </div>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                      "p-10 text-left bento-card font-black italic uppercase text-2xl transition-all group flex items-center justify-between border-2",
                      !isSelected && !showCorrect && "bg-white/[0.03] border-white/5 hover:border-primary hover:text-primary",
                      showCorrect && "bg-primary border-primary text-black",
                      showWrong && "bg-destructive border-destructive text-white"
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect && <CheckCircle2 className="w-8 h-8" />}
                    {showWrong && <XCircle className="w-8 h-8" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="TYPE_RESPONSE..."
                className="h-24 text-5xl text-impact text-center border-white/10 bg-zinc-900/60 text-white focus:border-primary uppercase rounded-none px-10 border-2"
                autoFocus
              />
              <GameButton 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="w-full h-20 text-xl"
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
    <SceneContainer className="bg-background">
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}