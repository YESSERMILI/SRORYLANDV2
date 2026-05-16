"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Terminal, Cpu, Zap, Activity } from "lucide-react";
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
        userAnswer: answer || "TIME_OUT",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`System data target was "${currentQ.correctAnswer}".`);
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
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-12 bg-zinc-950">
        <div className="w-20 h-20 border-4 border-primary border-t-transparent animate-spin rounded-full glow-primary" />
        <div className="space-y-4 text-center">
          <p className="text-impact text-4xl text-primary animate-pulse tracking-tighter italic">Establishing_Link</p>
          <p className="text-technical">Neural_Packet_Sync_In_Progress...</p>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      
      {/* TACTICAL HUD HEADER */}
      <div className="p-6 md:p-8 flex items-center justify-between sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-6">
          <Link href="/play" className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex flex-col">
            <span className="text-technical text-primary">Neural_Session_{currentQuestionIndex + 1}/5</span>
            <h1 className="text-2xl font-black italic uppercase tracking-tighter text-white">Active_Interface</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-10">
           <div className="flex flex-col items-end">
              <span className="text-technical">Session_Yield</span>
              <span className="text-2xl font-black italic text-white leading-none">{score}</span>
           </div>
           <div className={cn(
             "flex items-center gap-4 px-8 py-3 rounded-xl bg-black/40 border transition-all font-mono text-2xl shadow-2xl",
             timeLeft < 5 ? "text-secondary border-secondary animate-pulse" : "text-primary border-primary/20"
           )}>
             <Clock className="w-5 h-5" />
             <span className="font-black">{timeLeft}S</span>
           </div>
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-12 flex flex-col gap-12">
        
        {/* CENTRAL TERMINAL MODULE */}
        <div className="hud-glass p-16 md:p-24 rounded-[3rem] hud-border relative overflow-hidden group">
          <div className="absolute top-10 left-10 flex items-center gap-3">
            <Terminal className="w-5 h-5 text-primary opacity-40" />
            <span className="text-technical italic">{currentQ.type} // DATA_SYNC</span>
          </div>
          
          <div className="absolute top-10 right-10 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary opacity-20" />
            <span className="text-technical text-primary/40 italic">SEC_{currentQ.category}</span>
          </div>

          <div className="w-full text-center space-y-12 mt-8">
             {currentQ.type === 'word-scramble' ? (
                <div className="space-y-6">
                  <p className="text-technical">Unscramble_System_Node</p>
                  <h2 className="text-7xl md:text-9xl font-black italic uppercase text-primary tracking-tighter glow-text-primary leading-none">
                    {currentQ.scrambled}
                  </h2>
                </div>
             ) : currentQ.type === 'missing-letters' ? (
                <div className="space-y-6">
                  <p className="text-technical">Identify_Missing_Neural_Packets</p>
                  <h2 className="text-7xl md:text-9xl font-black italic uppercase text-primary tracking-[0.2em] leading-none">
                    {currentQ.display}
                  </h2>
                </div>
             ) : currentQ.type === 'emoji-clue' ? (
                <div className="space-y-10">
                  <p className="text-technical">Visual_Decryption_Protocol</p>
                  <div className="text-9xl md:text-[12rem] drop-shadow-[0_0_30px_rgba(0,242,255,0.35)] animate-in zoom-in duration-500">
                    {currentQ.question}
                  </div>
                </div>
             ) : (
                <div className="space-y-6">
                  <h2 className="text-5xl md:text-7xl font-black italic uppercase text-white leading-[0.9] tracking-tighter max-w-4xl mx-auto">
                    {currentQ.question}
                  </h2>
                </div>
             )}
          </div>
        </div>

        {/* HUD FEEDBACK MODULE */}
        <div className="min-h-[100px]">
          {explanation && (
            <div className="hud-glass bg-primary/5 p-8 rounded-2xl hud-border border-primary/20 flex items-start gap-6 animate-in slide-in-from-bottom-6 duration-700">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 shadow-2xl">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-technical text-primary mb-1">Post_Link_Analysis</p>
                <p className="text-lg font-bold text-white leading-relaxed uppercase italic tracking-tight">{explanation}</p>
              </div>
            </div>
          )}
        </div>

        {/* RESPONSE INTERFACE */}
        <div className="space-y-8">
          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      "p-10 text-left rounded-3xl transition-all border font-black italic uppercase text-2xl tracking-tighter group flex items-center justify-between shadow-xl",
                      !isSelected && !showCorrect && "hud-glass border-white/5 hover:border-primary/40 hover:bg-white/[0.03]",
                      showCorrect && "bg-primary text-black border-primary shadow-[0_0_30px_rgba(0,242,255,0.3)]",
                      showWrong && "bg-secondary border-secondary text-white shadow-[0_0_30px_rgba(255,23,68,0.3)]"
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
            <div className="flex flex-col gap-6 max-w-3xl mx-auto w-full">
              <div className="relative group">
                <Input 
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                  disabled={isCorrect !== null}
                  placeholder="Awaiting manual neural input..."
                  className="h-24 text-5xl text-center rounded-[2rem] bg-zinc-950/60 border-2 border-white/10 text-white focus:border-primary font-black uppercase italic tracking-tighter shadow-2xl transition-all"
                  autoFocus
                />
                <div className="absolute top-1/2 -translate-y-1/2 left-8 opacity-20 group-focus-within:opacity-100 transition-opacity">
                  <Terminal className="w-6 h-6 text-primary" />
                </div>
              </div>
              <button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-20 w-full rounded-[2rem] bg-primary text-black font-black uppercase italic text-2xl tracking-widest hover:opacity-90 disabled:opacity-30 transition-all shadow-[0_0_30px_rgba(0,242,255,0.2)]"
              >
                SUBMIT_LINK_SEQUENCE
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