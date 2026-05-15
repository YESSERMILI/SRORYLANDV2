"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, CheckCircle2, XCircle, Lightbulb, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const QUESTION_LIMIT = 5;

function ArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "casual";
  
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
      setScore(prev => prev + 250 + (timeLeft * 10));
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "Time Expired",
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
    }, 3500);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-6">
        <div className="w-12 h-12 border-4 border-t-primary border-slate-800 rounded-full animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Starting your quiz...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 lg:p-10 gap-8">
      
      {/* HUD Header */}
      <div className="flex items-center justify-between p-5 bg-slate-900 border border-white/5 rounded-[2rem] shadow-xl">
        <Link href="/play" className="p-2.5 hover:bg-white/5 rounded-xl transition-all border border-white/5">
          <ChevronLeft className="w-5 h-5 text-white/40" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30">Question</span>
          <span className="text-xl font-black italic text-white leading-none">
            {currentQuestionIndex + 1} / {QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-xl font-black text-[11px] italic shadow-inner border transition-colors",
          timeLeft < 5 ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-primary/10 text-primary border-primary/20"
        )}>
          <Clock className="w-3.5 h-3.5" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8">
        {/* Question Panel */}
        <div className="bg-slate-900 border border-white/10 p-10 lg:p-16 rounded-[3rem] shadow-2xl text-center space-y-8 flex flex-col items-center justify-center min-h-[350px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-3xl rounded-full" />
          
          <div className="px-4 py-1 bg-white/5 rounded-full border border-white/10">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">{currentQ.category}</span>
          </div>
          
          <div className="max-w-2xl w-full">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Unscramble:</p>
                <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-white drop-shadow-lg">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Complete the word:</p>
                <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-white drop-shadow-lg">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Guess the subject:</p>
                <div className="text-7xl lg:text-8xl">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-2xl lg:text-4xl font-black italic uppercase tracking-tight leading-tight text-white">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Interaction Console */}
        <div className="space-y-6 max-w-2xl mx-auto w-full">
          {explanation && (
            <div className="p-6 bg-slate-900 border border-primary/20 rounded-[2rem] flex items-start gap-4 animate-in slide-in-from-bottom-2">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                <Lightbulb className="w-4 h-4 text-primary" />
              </div>
              <p className="text-xs font-bold text-white/70 leading-relaxed">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-12">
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
                      "p-6 text-left rounded-[1.5rem] font-black italic uppercase text-sm transition-all border-2 flex items-center justify-between group",
                      !isSelected && !showCorrect && "bg-slate-900 border-white/5 hover:border-primary/40 text-white/80",
                      showCorrect && "bg-emerald-500/10 border-emerald-500 text-emerald-400",
                      showWrong && "bg-red-500/10 border-red-500 text-red-400"
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect && <CheckCircle2 className="w-5 h-5" />}
                    {showWrong && <XCircle className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-4 pb-12">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="Type your answer..."
                className="h-16 text-2xl font-black italic text-center rounded-2xl border-white/10 bg-slate-900 text-white focus:border-primary shadow-xl uppercase"
                autoFocus
              />
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-14 rounded-xl text-[10px] font-black uppercase italic tracking-widest bg-primary text-black hover:scale-[1.02] transition-all"
              >
                Submit <Send className="w-4 h-4 ml-2" />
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
    <SceneContainer className="bg-slate-950">
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}