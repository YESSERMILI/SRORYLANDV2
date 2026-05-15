"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { Clock, ChevronLeft, Info, HelpCircle, CheckCircle2, XCircle } from "lucide-react";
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
      <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-technical text-[10px]">Processing_Question...</p>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col p-4 lg:p-10 w-full max-w-4xl mx-auto gap-6">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 glass-panel rounded-2xl border-white/5">
        <Link href="/play" className="p-2 hover:bg-white/5 rounded-xl transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-technical text-[8px] opacity-40">Progress // {currentQuestionIndex + 1} of {QUESTION_LIMIT}</span>
          <span className="text-sm font-black uppercase italic tracking-widest">{mode} MODE</span>
        </div>
        <div className={cn(
          "flex items-center gap-2 px-3 py-1 rounded-lg font-black italic",
          timeLeft < 5 ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
        )}>
          <Clock className="w-4 h-4" />
          <span>{timeLeft}S</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        {/* Question Area */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 lg:p-16 glass-panel rounded-[3rem] relative overflow-hidden bg-gradient-to-b from-white/[0.02] to-transparent">
          <div className="text-technical text-[8px] mb-6 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5">
            {currentQ.category}
          </div>
          
          <h2 className="text-2xl lg:text-4xl font-black italic uppercase tracking-tight max-w-2xl leading-tight">
            {currentQ.type === 'word-scramble' ? (
              <div className="space-y-4">
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.3em]">Unscramble Sequence:</p>
                <span className="text-4xl lg:text-6xl font-black text-primary tracking-widest block">{currentQ.scrambled}</span>
              </div>
            ) : currentQ.type === 'missing-letters' ? (
              <div className="space-y-4">
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.3em]">Fill Data Gap:</p>
                <span className="text-4xl lg:text-6xl font-black text-primary tracking-widest block">{currentQ.display}</span>
              </div>
            ) : currentQ.type === 'emoji-clue' ? (
              <div className="space-y-4">
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.3em]">Decrypt Visuals:</p>
                <span className="text-6xl lg:text-8xl block">{currentQ.question}</span>
              </div>
            ) : (
              currentQ.question
            )}
          </h2>
        </div>

        {/* Answer Area */}
        <div className="grid grid-cols-1 gap-4">
          {explanation && (
            <div className="p-5 glass-panel border-primary/20 rounded-2xl flex items-start gap-4 animate-in slide-in-from-bottom-2 bg-primary/5">
              <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-sm text-white/60 leading-relaxed italic">{explanation}</p>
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
                      "p-6 text-left rounded-2xl border-2 transition-all font-black italic uppercase text-lg relative flex items-center justify-between group",
                      !isSelected && !showTruth && "border-white/5 bg-black/40 hover:border-primary/40",
                      isCorrectOption && "border-primary bg-primary/10 text-primary",
                      isWrongOption && "border-destructive bg-destructive/10 text-destructive",
                      showTruth && !isSelected && "border-primary/20 bg-primary/5 text-primary/40"
                    )}
                  >
                    <span>{option}</span>
                    {isSelected && isCorrect === true && <CheckCircle2 className="w-5 h-5" />}
                    {isSelected && isCorrect === false && <XCircle className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-3 pb-8">
              <Input 
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnswer(wordInput)}
                disabled={isCorrect !== null}
                placeholder="SUBMIT_RESPONSE..."
                className="h-20 text-2xl font-black italic uppercase tracking-wider text-center rounded-2xl border-2 border-white/5 bg-black/40 focus:border-primary transition-all"
                autoFocus
              />
              <Button 
                onClick={() => handleAnswer(wordInput)}
                disabled={!wordInput || isCorrect !== null}
                className="h-20 rounded-2xl text-lg font-black italic uppercase tracking-widest bg-primary text-black hover:scale-[1.02] transition-all"
              >
                Execute Command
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