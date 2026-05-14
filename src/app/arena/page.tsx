
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { HelpCircle, Zap, Shield, SkipForward, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const QUESTION_LIMIT = 5;

export default function ArenaPage() {
  const router = useRouter();
  const { addXP, addCoins } = useGameData();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<AdaptiveQuizQuestionGenerationOutput[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setExplanation(null);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setTimeLeft(15);
    
    try {
      const res = await adaptiveQuizQuestionGeneration({
        difficultyLevel: 'medium',
        previousQuestions: questions.map(q => q.question)
      });
      setQuestions(prev => [...prev, res]);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  }, [questions]);

  useEffect(() => {
    fetchQuestion();
  }, []); // Initial load

  useEffect(() => {
    if (loading || gameOver || selectedAnswer) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSelect(""); // Timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, gameOver, selectedAnswer]);

  const handleSelect = async (answer: string) => {
    if (selectedAnswer || loading) return;
    
    setSelectedAnswer(answer);
    const correct = answer === questions[currentQuestionIndex].correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(prev => prev + 100 + (timeLeft * 10));
    }

    // Get explanation
    try {
      const explainRes = await personalizedAnswerExplanation({
        question: questions[currentQuestionIndex].question,
        userAnswer: answer || "Time out",
        correctAnswer: questions[currentQuestionIndex].correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation("Great job! Keep going to the next round.");
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
        // Save results then redirect
        addXP(score + 500);
        addCoins(score / 2);
        setTimeout(() => router.push(`/results?score=${score}`), 1000);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        fetchQuestion();
      }
    }, 4000);
  };

  if (loading && questions.length <= currentQuestionIndex) {
    return (
      <SceneContainer>
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="font-headline font-black uppercase tracking-widest text-primary animate-pulse">Syncing Arena...</p>
        </div>
      </SceneContainer>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-6 gap-6 overflow-hidden">
        {/* HUD Top */}
        <div className="flex items-center justify-between hud-panel">
          <div className="flex flex-col gap-1">
             <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Progress</span>
             <span className="text-sm font-black font-headline tracking-tight">Q {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
          </div>

          {/* Timer Replacement */}
          <div className="relative flex items-center justify-center">
             <div className={cn(
               "w-12 h-12 rounded-full border-4 flex items-center justify-center transition-colors",
               timeLeft < 5 ? "border-red-500 animate-pulse" : "border-primary"
             )}>
                <span className="text-sm font-black">{timeLeft}</span>
             </div>
          </div>

          <div className="flex flex-col items-end gap-1">
             <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Score</span>
             <span className="text-sm font-black font-headline text-secondary">{score}</span>
          </div>
        </div>

        {/* HUD Sub Bar */}
        <div className="w-full">
           <SegmentedProgress value={((currentQuestionIndex + 1) / QUESTION_LIMIT) * 100} segments={QUESTION_LIMIT} />
        </div>

        {/* Arena Stage */}
        <div className="flex-1 flex flex-col gap-6 animate-in zoom-in duration-500">
           <div className="glass rounded-[2rem] p-8 min-h-[160px] flex items-center justify-center text-center relative overflow-hidden border-primary/20">
              <div className="absolute top-0 left-0 w-24 h-24 bg-primary/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-secondary/10 blur-3xl rounded-full translate-x-1/2 translate-y-1/2" />
              <p className="text-xl font-bold leading-relaxed relative z-10">{currentQ.question}</p>
           </div>

           <div className="grid grid-cols-1 gap-3">
              {currentQ.options.map((option, i) => {
                const isSelected = selectedAnswer === option;
                const isCorrectOption = isSelected && isCorrect === true;
                const isWrongOption = isSelected && isCorrect === false;
                const showTruth = selectedAnswer && option === currentQ.correctAnswer;
                
                return (
                  <button 
                    key={i}
                    onClick={() => handleSelect(option)}
                    disabled={!!selectedAnswer}
                    className={cn(
                      "py-4 px-6 rounded-2xl glass font-bold text-left transition-all relative overflow-hidden flex items-center justify-between border-white/5",
                      isSelected && "scale-95 border-primary/50",
                      isCorrectOption && "bg-green-500/20 border-green-500/50 text-green-400",
                      isWrongOption && "bg-red-500/20 border-red-500/50 text-red-400",
                      showTruth && "bg-green-500/20 border-green-500/50 text-green-400"
                    )}
                  >
                    <span className="relative z-10">{option}</span>
                    {isSelected && isCorrect === true && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                    {isSelected && isCorrect === false && <XCircle className="w-5 h-5 text-red-400" />}
                    {showTruth && !isSelected && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                  </button>
                );
              })}
           </div>
        </div>

        {/* Explanation Card */}
        {explanation && (
          <div className="glass rounded-2xl p-4 border-primary/30 animate-in slide-in-from-bottom-8 duration-500">
             <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-primary/10 shrink-0">
                   <HelpCircle className="w-4 h-4 text-primary" />
                </div>
                <div className="space-y-1">
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Intelligence Report</h4>
                   <p className="text-xs text-white/80 leading-relaxed italic">"{explanation}"</p>
                </div>
             </div>
          </div>
        )}

        {/* Power Ups Sidebar */}
        <div className="flex justify-center gap-4 py-4">
           <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-muted-foreground opacity-50"><Shield className="w-6 h-6" /></button>
           <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-muted-foreground opacity-50"><Zap className="w-6 h-6" /></button>
           <button className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-muted-foreground opacity-50"><SkipForward className="w-6 h-6" /></button>
        </div>
      </div>
    </SceneContainer>
  );
}
