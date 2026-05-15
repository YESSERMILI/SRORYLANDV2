"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, Info, HelpCircle, CheckCircle2, XCircle, Sparkles } from "lucide-react";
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
  const [timeLeft, setTimeLeft] = useState(15);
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
        userAnswer: answer || "Time up",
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
    }, 3500);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin shadow-[0_0_30px_rgba(168,85,247,0.3)]" />
        <p className="text-xs font-black uppercase tracking-widest text-primary/50 animate-pulse">Summoning Nexus Knowledge...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col p-4 lg:p-12 w-full max-w-5xl mx-auto gap-8">
      
      {/* Header */}
      <div className="flex items-center justify-between p-6 glass-panel rounded-[2.5rem] bg-white/5 border-white/10">
        <Link href="/play" className="p-3 hover:bg-white/10 rounded-2xl transition-all">
          <ChevronLeft className="w-6 h-6 text-white/40" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-1">Session Protocol</span>
          <span className="text-sm font-black uppercase tracking-widest bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {mode} STAGE {currentQuestionIndex + 1}
          </span>
        </div>
        <div className={cn(
          "flex items-center gap-3 px-5 py-2 rounded-2xl font-black transition-all duration-300",
          timeLeft < 5 ? "bg-destructive/10 text-destructive shadow-[0_0_20px_rgba(239,68,68,0.2)]" : "bg-primary/10 text-primary shadow-[0_0_20px_rgba(168,85,247,0.2)]"
        )}>
          <Clock className="w-5 h-5" />
          <span className="text-lg">{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8">
        {/* Question Area */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-12 lg:p-24 glass-panel rounded-[4rem] relative overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
          
          <div className="flex items-center gap-3 px-5 py-2 rounded-full border border-primary/20 bg-primary/5 mb-10">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">{currentQ.category}</span>
          </div>
          
          <h2 className="text-3xl lg:text-6xl font-black tracking-tight max-w-3xl leading-tight text-white drop-shadow-2xl">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-6">
                <p className="text-[11px] text-white/30 font-bold uppercase tracking-[0.4em]">Unscramble Data:</p>
                <span className="text-5xl lg:text-8xl font-black text-primary tracking-widest block drop-shadow-[0_0_30px_rgba(168,85,247,0.3)]">{currentQ.scrambled}</span>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-6">
                <p className="text-[11px] text-white/30 font-bold uppercase tracking-[0.4em]">Reconstruct Sequence:</p>
                <span className="text-5xl lg:text-8xl font-black text-secondary tracking-widest block drop-shadow-[0_0_30px_rgba(236,72,153,0.3)]">{currentQ.display}</span>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-6">
                <p className="text-[11px] text-white/30 font-bold uppercase tracking-[0.4em]">Decrypt Visuals:</p>
                <span className="text-7xl lg:text-[10rem] block leading-none">{currentQ.question}</span>
              </div>
            ) : (
              currentQ.question
            )}
          </h2>
        </div>

        {/* Answer Area */}
        <div className="grid grid-cols-1 gap-6">
          {explanation && (
            <div className="p-6 glass-panel border-primary/20 rounded-[2.5rem] flex items-start gap-5 animate-in slide-in-from-bottom-4 bg-primary/5">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Info className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm lg:text-base text-white/60 leading-relaxed font-medium italic">{explanation}</p>
            </div>
          )}

          {['multiple-choice', 'true-false', 'odd-one-out', 'fact-check'].includes(currentQ.type) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-10">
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
                      "p-8 text-left rounded-[2rem] border-2 transition-all font-black text-xl relative flex items-center justify-between group",
                      !isSelected && !showTruth && "border-white/5 bg-white/5 hover:border-primary/40 hover:bg-primary/5",
                      isCorrectOption && "border-primary bg-primary/10 text-primary shadow-[0_0_40px_rgba(168,85,247,0.2)]",
                      isWrongOption && "border-destructive bg-destructive/10 text-destructive shadow-[0_0_40px_rgba(239,68,68,0.2)]",
                      showTruth && !isSelected && "border-primary/30 bg-primary/5 text-primary/60"
                    )}
                  >
                    <span className="tracking-tight">{option}</span>
                    {isSelected && isCorrect === true && <CheckCircle2 className="w-7 h-7" />}
                    {isSelected && isCorrect === false && <XCircle className="w-7 h-7" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-5 pb-10">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="SUBMIT_DATA..."
                className="h-24 text-4xl font-black text-center rounded-[2.5rem] border-2 border-white/10 bg-white/5 focus:border-primary transition-all tracking-wider text-white"
                autoFocus
              />
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-24 rounded-[2.5rem] text-xl font-black uppercase tracking-[0.3em] bg-gradient-to-r from-primary to-secondary text-white hover:scale-[1.02] shadow-2xl"
              >
                Transmit Echo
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