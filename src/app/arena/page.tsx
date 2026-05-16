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
        userAnswer: answer || "Time out",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`The correct answer was "${currentQ.correctAnswer}".`);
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
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-10">
        <div className="w-20 h-20 rounded-[1.5rem] bg-secondary flex items-center justify-center animate-bounce">
           <Cpu className="w-10 h-10 text-black" />
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-secondary italic">LOADING QUESTION...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full p-4 lg:p-10 gap-8">
      
      {/* Centered HUD Header */}
      <div className="bento-card bg-zinc-900 p-8 flex items-center justify-between border border-white/5 shadow-2xl">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-12 h-12 rounded-[1rem] bento-card border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary italic">ARENA MATCH</span>
            <span className="text-xl lg:text-3xl text-impact">QUESTION {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-4 px-6 py-3 rounded-full font-black text-sm transition-all italic border-4",
          timeLeft < 5 ? "border-destructive text-destructive bg-destructive/10" : "border-secondary text-secondary bg-secondary/10"
        )}>
          <Clock className="w-5 h-5" />
          <span>{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8">
        {/* Module Terminal */}
        <div className="bento-card bg-primary p-12 lg:p-24 flex flex-col items-center justify-center text-center relative overflow-hidden flex-1 shadow-[0_0_100px_rgba(168,85,247,0.2)]">
          <div className="absolute top-8 left-8 flex gap-3 items-center opacity-60">
             <Terminal className="w-5 h-5 text-white" />
             <span className="text-[10px] font-black text-white uppercase tracking-[0.4em]">{currentQ.type}</span>
          </div>
          
          <div className="px-6 py-2 rounded-full bg-black/20 border border-white/20 mb-12">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white italic">{currentQ.category}</span>
          </div>
          
          <div className="max-w-4xl w-full">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-8">
                <p className="text-[12px] font-black text-white/60 uppercase tracking-[0.5em] italic">UNSCRAMBLE THIS</p>
                <h2 className="text-6xl lg:text-9xl text-impact text-white glow-text-primary">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-8">
                <p className="text-[12px] font-black text-white/60 uppercase tracking-[0.5em] italic">FILL IN THE BLANKS</p>
                <h2 className="text-6xl lg:text-9xl text-impact text-white glow-text-primary">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-12">
                <p className="text-[12px] font-black text-white/60 uppercase tracking-[0.5em] italic">GUESS FROM EMOJIS</p>
                <div className="text-9xl filter drop-shadow-[0_0_40px_rgba(255,255,255,0.3)]">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-4xl lg:text-6xl text-impact leading-none text-white text-balance glow-text-primary">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Action Interface */}
        <div className="max-w-3xl mx-auto w-full space-y-8 pb-32 lg:pb-0">
          {explanation && (
            <div className="bento-card bg-zinc-900 p-8 flex items-start gap-8 animate-in slide-in-from-bottom-4 border border-secondary/20 shadow-2xl">
              <Lightbulb className="w-6 h-6 text-secondary shrink-0 mt-1" />
              <div className="space-y-2 text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-secondary italic">EXPLANATION</p>
                <p className="text-sm font-black text-white leading-relaxed uppercase italic">{explanation}</p>
              </div>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                      "p-10 text-left rounded-[1.5rem] font-black italic uppercase text-sm transition-all group flex items-center justify-between border-4",
                      !isSelected && !showCorrect && "bg-zinc-900 border-white/10 hover:border-white/40 hover:scale-105",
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
            <div className="flex flex-col gap-6">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="TYPE YOUR ANSWER..."
                className="h-24 text-4xl text-impact text-center border-white/10 bg-zinc-900 text-white focus:border-secondary uppercase rounded-[1.5rem]"
                autoFocus
              />
              <GameButton 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="w-full h-20 text-lg"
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
    <SceneContainer className="bg-black">
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}