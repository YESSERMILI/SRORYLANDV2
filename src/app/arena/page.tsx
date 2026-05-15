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
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-8">
        <div className="w-16 h-16 border-4 border-t-primary border-slate-200 rounded-full animate-spin shadow-xl shadow-primary/10" />
        <p className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Fetching Question...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full p-6 lg:p-12 gap-10">
      
      {/* Header Info */}
      <div className="flex items-center justify-between p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm">
        <Link href="/play" className="p-3 hover:bg-slate-50 rounded-2xl transition-all border border-slate-100">
          <ChevronLeft className="w-6 h-6 text-slate-400" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Progress</span>
          <span className="text-xl font-black italic text-slate-800">
            {currentQuestionIndex + 1} / {QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm italic shadow-sm transition-colors",
          timeLeft < 5 ? "bg-red-50 text-red-500 border border-red-100" : "bg-primary/10 text-primary border border-primary/20"
        )}>
          <Clock className="w-4 h-4" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-10">
        {/* Question Area */}
        <div className="bg-white border border-slate-100 p-12 lg:p-20 rounded-[4rem] shadow-xl text-center space-y-10 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full" />
          
          <div className="px-5 py-1.5 bg-slate-100 rounded-full relative z-10 border border-slate-200">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{currentQ.category}</span>
          </div>
          
          <div className="max-w-3xl w-full relative z-10">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Unscramble this word:</p>
                <h2 className="text-6xl lg:text-8xl font-black italic uppercase tracking-tighter text-slate-800 drop-shadow-sm">{currentQ.scrambled}</h2>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Complete the word:</p>
                <h2 className="text-6xl lg:text-8xl font-black italic uppercase tracking-tighter text-slate-800 drop-shadow-sm">{currentQ.display}</h2>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-6">
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Identify the subject:</p>
                <div className="text-8xl lg:text-9xl drop-shadow-xl">{currentQ.question}</div>
              </div>
            ) : (
              <h2 className="text-3xl lg:text-5xl font-black italic uppercase tracking-tight leading-none text-slate-800">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Interaction Console */}
        <div className="space-y-8 max-w-4xl mx-auto w-full">
          {explanation && (
            <div className="p-8 bg-slate-100 border border-slate-200 rounded-[2.5rem] flex items-start gap-5 animate-in slide-in-from-bottom-4 duration-500 shadow-sm">
              <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
              <p className="text-base font-bold text-slate-600 leading-relaxed">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-16">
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
                      "p-8 text-left rounded-[2.5rem] font-black italic uppercase text-base transition-all border-2 flex items-center justify-between group shadow-sm",
                      !isSelected && !showCorrect && "bg-white border-slate-100 hover:border-primary/40 hover:bg-slate-50 text-slate-700",
                      showCorrect && "bg-emerald-50 border-emerald-500 text-emerald-600 shadow-emerald-500/10",
                      showWrong && "bg-red-50 border-red-500 text-red-600 shadow-red-500/10"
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
            <div className="flex flex-col gap-5 pb-16 max-w-2xl mx-auto w-full">
              <div className="relative">
                <Input 
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                  disabled={isCorrect !== null}
                  placeholder="Type your answer here..."
                  className="h-24 text-4xl font-black italic text-center rounded-[2.5rem] border-slate-200 bg-white focus:border-primary/50 shadow-xl uppercase transition-all"
                  autoFocus
                />
              </div>
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-20 rounded-[2rem] text-sm font-black uppercase italic tracking-[0.2em] bg-black text-primary hover:scale-[1.02] shadow-xl shadow-black/10 transition-all"
              >
                Submit <Send className="w-5 h-5 ml-3" />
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
    <SceneContainer className="bg-slate-50">
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}