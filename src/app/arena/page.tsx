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
        <div className="w-10 h-10 border-4 border-t-primary border-white/5 rounded-full animate-spin" />
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Loading question...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 lg:p-10 gap-6">
      
      {/* Quiz Header */}
      <div className="flex items-center justify-between p-4 glass-panel rounded-2xl shadow-xl">
        <Link href="/play" className="p-2 hover:bg-white/5 rounded-xl transition-all border border-white/5">
          <ChevronLeft className="w-4 h-4 text-white/40" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[8px] font-bold uppercase tracking-widest text-white/30">Question</span>
          <span className="text-lg font-black italic text-white leading-none">
            {currentQuestionIndex + 1} of {QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-[10px] shadow-inner border transition-colors",
          timeLeft < 5 ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-primary/10 text-primary border-primary/20"
        )}>
          <Clock className="w-3.5 h-3.5" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        {/* Question Area */}
        <div className="glass-panel p-8 lg:p-12 rounded-[2rem] shadow-2xl text-center flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
          
          <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20 mb-6">
            <span className="text-[9px] font-bold uppercase tracking-widest text-primary">{currentQ.category}</span>
          </div>
          
          <div className="max-w-2xl w-full">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Unscramble the word:</p>
                <h2 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Complete the word:</p>
                <h2 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter text-white">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Guess the clue:</p>
                <div className="text-6xl lg:text-7xl">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-xl lg:text-3xl font-black italic uppercase tracking-tight leading-snug text-white">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Input/Options Area */}
        <div className="space-y-6 max-w-2xl mx-auto w-full">
          {explanation && (
            <div className="p-5 glass-panel rounded-[1.5rem] flex items-start gap-4 animate-in slide-in-from-bottom-2">
              <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                <Lightbulb className="w-4 h-4 text-primary" />
              </div>
              <p className="text-[11px] font-medium text-white/70 leading-relaxed">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-12">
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
                      "p-5 text-left rounded-[1.25rem] font-bold italic uppercase text-[11px] transition-all border-2 flex items-center justify-between group",
                      !isSelected && !showCorrect && "glass-panel border-white/5 hover:border-primary/40 text-white/80",
                      showCorrect && "bg-emerald-500/10 border-emerald-500 text-emerald-400",
                      showWrong && "bg-red-500/10 border-red-500 text-red-400"
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect && <CheckCircle2 className="w-4 h-4" />}
                    {showWrong && <XCircle className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-3 pb-12">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="Enter your answer..."
                className="h-14 text-xl font-bold italic text-center rounded-xl border-white/10 glass-panel text-white focus:border-primary shadow-xl uppercase"
                autoFocus
              />
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-12 rounded-xl text-[10px] font-bold uppercase tracking-widest bg-primary text-white hover:scale-[1.02] transition-all"
              >
                Submit <Send className="w-3.5 h-3.5 ml-2" />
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