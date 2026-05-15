"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, Info, HelpCircle, CheckCircle2, XCircle, Sparkles, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const QUESTION_LIMIT = 5;

function ArenaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "casual";
  const tournamentId = searchParams.get("id");
  
  const { addRewards, recordTournamentScore } = useGameData();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<AdaptiveQuizQuestionGenerationOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(mode === 'tournament' ? 10 : 15);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [wordInput, setWordInput] = useState("");
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setExplanation(null);
    setSelectedAnswer(null);
    setWordInput("");
    setIsCorrect(null);
    setTimeLeft(mode === 'tournament' ? 10 : 15);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: mode === 'tournament' ? 'hard' : 'medium',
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
    if (loading || gameOver || selectedAnswer || isCorrect !== null) {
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
  }, [loading, gameOver, selectedAnswer, isCorrect]);

  useEffect(() => {
    if (timeLeft === 0 && !selectedAnswer && !loading && !gameOver && isCorrect === null) {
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
      setScore(prev => prev + 200 + (timeLeft * 10));
    }

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: currentQ.question,
        userAnswer: answer || "Timed out",
        correctAnswer: currentQ.correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation(`The correct answer is "${currentQ.correctAnswer}".`);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        if (mode === 'tournament' && tournamentId) {
          recordTournamentScore(parseInt(tournamentId), score);
        }
        addRewards({
           xp: score + 200,
           coins: Math.floor(score / 4),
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
      <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary/50 animate-pulse">Syncing Session...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col p-4 lg:p-12 w-full max-w-5xl mx-auto gap-8 overflow-y-auto no-scrollbar pb-32">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 glass-panel rounded-[2rem] bg-white/[0.02]">
        <Link href="/play" className="p-2 hover:bg-white/5 rounded-xl transition-all">
          <ChevronLeft className="w-5 h-5 text-white/30" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Session Stage</span>
          <span className="text-sm font-black text-primary uppercase">
            {currentQuestionIndex + 1} OF {QUESTION_LIMIT}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-4 py-1.5 rounded-xl font-black transition-all duration-300",
          timeLeft < 5 ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
        )}>
          <Clock className="w-4 h-4" />
          <span className="text-sm">{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        {/* Question Area */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-10 lg:p-20 glass-panel rounded-[3rem] relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-transparent border-white/5 shadow-2xl min-h-[400px]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary opacity-20" />
          
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 mb-8">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-[9px] font-black text-primary uppercase tracking-widest">{currentQ.category}</span>
          </div>
          
          <div className="max-w-3xl">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.4em]">Unscramble:</p>
                <span className="text-5xl lg:text-8xl font-black text-white tracking-widest block drop-shadow-2xl">{currentQ.scrambled}</span>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.4em]">Complete:</p>
                <span className="text-5xl lg:text-8xl font-black text-white tracking-widest block drop-shadow-2xl">{currentQ.display}</span>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-6">
                <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.4em]">Solve Clue:</p>
                <span className="text-7xl lg:text-9xl block leading-none">{currentQ.question}</span>
              </div>
            ) : (
              <h2 className="text-2xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                {currentQ.question}
              </h2>
            )}
          </div>
        </div>

        {/* Answer Area */}
        <div className="flex flex-col gap-4">
          {explanation && (
            <div className="p-5 glass-panel border-primary/20 rounded-2xl flex items-start gap-4 animate-in slide-in-from-bottom-4 bg-primary/5">
              <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs lg:text-sm text-white/60 leading-relaxed font-medium italic">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-8">
              {currentQ.options?.map((option, i) => {
                const isSelected = selectedAnswer === option;
                const isCorrectOption = isSelected && isCorrect === true;
                const isWrongOption = isSelected && isCorrect === false;
                const showTruth = isCorrect !== null && option.toUpperCase() === currentQ.correctAnswer.toUpperCase();
                
                return (
                  <button 
                    key={i}
                    onClick={() => handleAnswer(option)}
                    disabled={isCorrect !== null}
                    className={cn(
                      "p-6 text-left rounded-2xl border transition-all font-black text-lg relative flex items-center justify-between group",
                      !isSelected && !showTruth && "border-white/5 bg-white/5 hover:border-primary/40",
                      isCorrectOption && "border-primary bg-primary/10 text-primary shadow-xl",
                      isWrongOption && "border-destructive bg-destructive/10 text-destructive shadow-xl",
                      showTruth && !isSelected && "border-primary/30 bg-primary/5 text-primary/60"
                    )}
                  >
                    <span className="truncate pr-4">{option}</span>
                    {isSelected && isCorrect === true && <CheckCircle2 className="w-5 h-5" />}
                    {isSelected && isCorrect === false && <XCircle className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-3 pb-8">
              <div className="relative">
                <Input 
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                  disabled={isCorrect !== null}
                  placeholder="Type your answer..."
                  className="h-20 text-3xl font-black text-center rounded-2xl border-white/10 bg-white/5 focus:border-primary transition-all text-white"
                  autoFocus
                />
              </div>
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-16 rounded-2xl text-base font-black uppercase tracking-widest bg-primary text-white hover:scale-[1.02] shadow-xl"
              >
                Submit Answer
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
    <SceneContainer>
      <Suspense fallback={null}>
        <ArenaContent />
      </Suspense>
    </SceneContainer>
  );
}