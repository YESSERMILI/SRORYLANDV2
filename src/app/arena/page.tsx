"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Cpu, Terminal, Zap } from "lucide-react";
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
      setExplanation(`Target data was "${currentQ.correctAnswer}".`);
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
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-12">
        <div className="w-16 h-16 border-2 border-primary border-t-transparent animate-spin rounded-full glow-primary" />
        <p className="text-technical animate-pulse italic">Connecting_Node_Neural_Link...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      
      {/* HUD HEADER */}
      <div className="p-6 md:p-8 flex items-center justify-between sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <span className="text-technical text-primary">Neural_Session_{currentQuestionIndex + 1}/5</span>
            <p className="text-lg font-black italic uppercase">Active_Link</p>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-3 px-6 py-2 rounded-xl bg-black/40 border transition-all font-mono text-xl",
          timeLeft < 5 ? "text-secondary border-secondary animate-pulse" : "text-primary border-primary/20"
        )}>
          <Clock className="w-4 h-4" />
          <span>{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-12 flex flex-col gap-12">
        
        {/* QUESTION DISPLAY */}
        <div className="hud-glass p-12 md:p-20 rounded-[2.5rem] relative overflow-hidden group">
          <div className="absolute top-8 left-8 flex items-center gap-3 opacity-30">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-technical italic">{currentQ.type}</span>
          </div>
          
          <div className="absolute top-8 right-8 text-technical text-primary/40 italic">
            SEC_{currentQ.category}
          </div>

          <div className="w-full text-center space-y-8 mt-4">
             {currentQ.type === 'word-scramble' ? (
                <div className="space-y-4">
                  <p className="text-technical">Unscramble Node Data</p>
                  <h2 className="text-6xl md:text-8xl font-black italic uppercase text-primary tracking-tighter glow-text-primary">{currentQ.scrambled}</h2>
                </div>
             ) : currentQ.type === 'missing-letters' ? (
                <div className="space-y-4">
                  <p className="text-technical">Fill Node Blanks</p>
                  <h2 className="text-6xl md:text-8xl font-black italic uppercase text-primary tracking-widest">{currentQ.display}</h2>
                </div>
             ) : currentQ.type === 'emoji-clue' ? (
                <div className="space-y-8">
                  <p className="text-technical">Visual Decryption Protocol</p>
                  <div className="text-8xl md:text-[10rem] drop-shadow-[0_0_20px_rgba(0,255,255,0.4)]">{currentQ.question}</div>
                </div>
             ) : (
                <h2 className="text-4xl md:text-6xl font-black italic uppercase text-white leading-[0.9] tracking-tight">
                  {currentQ.question}
                </h2>
             )}
          </div>
        </div>

        {/* FEEDBACK MODULE */}
        {explanation && (
          <div className="hud-glass bg-primary/5 p-6 rounded-2xl border-primary/20 flex items-start gap-4 animate-in slide-in-from-top-4 duration-500">
            <Lightbulb className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <p className="text-technical text-primary">Post_Link_Analysis</p>
              <p className="text-sm font-bold text-white leading-relaxed uppercase italic">{explanation}</p>
            </div>
          </div>
        )}

        {/* RESPONSE INPUTS */}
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
                      "p-8 text-left rounded-2xl transition-all border font-bold uppercase italic text-lg group flex items-center justify-between",
                      !isSelected && !showCorrect && "bg-zinc-900/40 border-white/5 hover:border-primary/40",
                      showCorrect && "bg-primary text-black border-primary shadow-[0_0_20px_rgba(0,255,255,0.3)]",
                      showWrong && "bg-secondary border-secondary text-white"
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
                placeholder="Initial input sequence..."
                className="h-20 text-4xl text-center rounded-2xl bg-zinc-900/40 border-white/10 text-white focus:border-primary font-black uppercase italic"
                autoFocus
              />
              <button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-16 w-full rounded-2xl bg-primary text-black font-black uppercase italic text-xl hover:opacity-90 disabled:opacity-30 transition-all"
              >
                SUBMIT_LINK
              </button>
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