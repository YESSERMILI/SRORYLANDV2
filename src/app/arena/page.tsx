"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Terminal, Zap, Loader2 } from "lucide-react";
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

  const handleAnswer = async (answer: string) => {
    if (selectedAnswer !== null || isCorrect !== null || loading || !answer.trim()) return;
    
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
        userAnswer: answer,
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
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <p className="mt-8 text-technical text-primary/60 animate-pulse tracking-[0.5em]">Establishing_Neural_Link...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      
      {/* ARENA HEADER */}
      <div className="p-6 md:p-8 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black transition-all">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex flex-col">
            <span className="text-technical text-primary/60">ARENA_NODE_{currentQuestionIndex + 1}/5</span>
            <h1 className="text-2xl font-black italic uppercase text-white tracking-tighter">PRISM_ARENA</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
           <div className={cn(
             "flex items-center gap-3 px-6 py-3 rounded-2xl border transition-all font-mono",
             timeLeft < 5 ? "text-destructive border-destructive animate-pulse" : "text-primary border-primary/20"
           )}>
             <Clock className="w-4 h-4" />
             <span className="text-xl font-black">{timeLeft}S</span>
           </div>
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 flex flex-col gap-10">
        
        {/* QUESTION PANEL */}
        <div className="hud-glass p-12 md:p-24 rounded-[3rem] border border-white/10 relative overflow-hidden bg-primary/5">
          <div className="absolute top-8 left-8 flex items-center gap-3">
            <Terminal className="w-4 h-4 text-primary/40" />
            <span className="text-technical text-primary/40 italic">{currentQ.type}</span>
          </div>

          <div className="w-full text-center space-y-12">
             {currentQ.type === 'word-scramble' ? (
                <div className="space-y-6">
                  <p className="text-technical">Decipher_Neural_Sequence</p>
                  <h2 className="text-6xl md:text-9xl font-black italic uppercase text-primary tracking-tighter animate-in zoom-in duration-700">
                    {currentQ.scrambled}
                  </h2>
                </div>
             ) : currentQ.type === 'missing-letters' ? (
                <div className="space-y-6">
                  <p className="text-technical">Repair_Corrupted_Code</p>
                  <h2 className="text-6xl md:text-9xl font-black italic uppercase text-primary tracking-[0.2em] animate-in zoom-in duration-700">
                    {currentQ.display}
                  </h2>
                </div>
             ) : currentQ.type === 'emoji-clue' ? (
                <div className="space-y-10">
                  <p className="text-technical">Visual_Decrypt</p>
                  <div className="text-[6rem] md:text-[10rem] animate-bounce">
                    {currentQ.question}
                  </div>
                </div>
             ) : (
                <h2 className="text-4xl md:text-6xl font-black italic uppercase text-white leading-tight tracking-tighter animate-in slide-in-from-bottom-8 duration-700">
                  {currentQ.question}
                </h2>
             )}
          </div>
        </div>

        {/* FEEDBACK MODULE */}
        <div className="min-h-[100px]">
          {explanation && (
            <div className="hud-glass p-8 rounded-[2rem] border border-secondary/20 bg-secondary/5 flex items-start gap-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center shrink-0">
                <Lightbulb className="w-6 h-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <p className="text-technical text-secondary">Neural_Analysis_Report</p>
                <p className="text-lg font-bold text-white/90 italic leading-relaxed">{explanation}</p>
              </div>
            </div>
          )}
        </div>

        {/* INTERACTIVE INPUTS */}
        <div className="space-y-6">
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
                      "hud-glass p-10 rounded-3xl text-left transition-all border-2 flex items-center justify-between group",
                      !isSelected && !showCorrect && "border-white/5 hover:border-primary/40",
                      showCorrect && "bg-accent/10 border-accent text-accent",
                      showWrong && "bg-destructive/10 border-destructive text-destructive"
                    )}
                  >
                    <span className="text-2xl font-black italic uppercase tracking-tight">{option}</span>
                    {showCorrect && <CheckCircle2 className="w-8 h-8" />}
                    {showWrong && <XCircle className="w-8 h-8" />}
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
                placeholder="INPUT_RESPONSE..."
                className="h-24 text-4xl text-center bg-black/40 border-2 border-white/10 text-white focus:border-primary font-black italic uppercase tracking-tight rounded-[2rem]"
                autoFocus
              />
              <button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput.trim() || isCorrect !== null}
                className="h-20 w-full rounded-[2rem] bg-primary text-black font-black italic uppercase text-2xl tracking-widest hover:scale-[1.02] active:scale-[0.98] disabled:opacity-20 transition-all shadow-[0_0_40px_rgba(230,255,0,0.3)]"
              >
                SUBMIT_LINK
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="h-20 md:hidden" /> {/* MOBILE SPACING */}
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