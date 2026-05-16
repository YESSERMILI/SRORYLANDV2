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
      setExplanation(`THE CORRECT ANSWER WAS "${currentQ.correctAnswer}".`);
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
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-12 bg-background">
        <div className="w-20 h-20 modular-border border-primary/20 bg-primary/10 flex items-center justify-center animate-float">
           <Cpu className="w-10 h-10 text-primary" />
        </div>
        <p className="text-xl font-black uppercase tracking-[0.5em] text-primary italic animate-pulse">LOADING QUESTION...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background">
      
      {/* HUD HEADER */}
      <div className="p-6 lg:p-10 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-8">
          <Link href="/play" className="w-12 h-12 bento-card flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-primary">MISSION_ACTIVE</span>
            <span className="text-2xl text-impact text-white">LEVEL {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-4 px-6 py-3 bento-card font-black text-lg transition-all italic border-white/10",
          timeLeft < 5 ? "text-destructive bg-destructive/5 border-destructive/20" : "text-secondary bg-secondary/5 border-secondary/20"
        )}>
          <Clock className="w-5 h-5" />
          <span>{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col p-6 lg:p-12 gap-10 max-w-5xl mx-auto w-full items-center justify-center">
        {/* QUESTION TERMINAL */}
        <div className="w-full bento-card bg-black/40 p-12 lg:p-20 flex flex-col items-center justify-center text-center relative border-white/10 animate-in zoom-in duration-700">
          <div className="absolute top-6 left-6 flex gap-3 items-center opacity-40">
             <Terminal className="w-5 h-5 text-primary" />
             <span className="text-[9px] font-black text-white uppercase tracking-[0.4em]">{currentQ.type}</span>
          </div>
          
          <div className="px-4 py-1 modular-border border-white/10 bg-white/5 mb-10">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white italic">{currentQ.category}</span>
          </div>
          
          <div className="w-full">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-sm font-black text-white/40 uppercase tracking-[0.4em] italic">UNSCRAMBLE</p>
                <h2 className="text-6xl lg:text-8xl text-impact text-primary glow-primary">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-sm font-black text-white/40 uppercase tracking-[0.4em] italic">FILL_BLANKS</p>
                <h2 className="text-6xl lg:text-8xl text-impact text-primary glow-primary tracking-[0.2em]">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-10">
                <p className="text-sm font-black text-white/40 uppercase tracking-[0.4em] italic">EMOJI_INPUT</p>
                <div className="text-7xl lg:text-9xl filter drop-shadow-[0_0_40px_rgba(255,255,255,0.2)]">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-4xl lg:text-6xl text-impact leading-tight text-white text-balance italic">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* INTERACTION AREA */}
        <div className="w-full space-y-8 animate-in slide-in-from-bottom-12 duration-1000">
          {explanation && (
            <div className="bento-card bg-white/5 p-6 flex items-start gap-6 border-secondary/20 glow-secondary">
              <Lightbulb className="w-6 h-6 text-secondary shrink-0 mt-1" />
              <div className="space-y-1">
                <p className="text-[9px] font-black uppercase tracking-widest text-secondary">FEEDBACK</p>
                <p className="text-md font-black text-white uppercase italic leading-tight">{explanation}</p>
              </div>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      "p-10 text-left bento-card font-black italic uppercase text-lg transition-all group flex items-center justify-between",
                      !isSelected && !showCorrect && "bg-white/5 border-white/5 hover:border-primary hover:text-primary",
                      showCorrect && "bg-secondary border-secondary text-black",
                      showWrong && "bg-destructive border-destructive text-white"
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect && <CheckCircle2 className="w-6 h-6" />}
                    {showWrong && <XCircle className="w-6 h-6" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="TYPE_INPUT..."
                className="h-20 text-4xl text-impact text-center border-white/10 bg-black/40 text-white focus:border-primary uppercase rounded-none"
                autoFocus
              />
              <GameButton 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="w-full h-16 text-md"
                variant="secondary"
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