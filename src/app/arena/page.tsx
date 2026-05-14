"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { HelpCircle, Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock } from "lucide-react";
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

    try {
      const explainRes = await personalizedAnswerExplanation({
        question: questions[currentQuestionIndex].question,
        userAnswer: answer || "Time out",
        correctAnswer: questions[currentQuestionIndex].correctAnswer
      });
      setExplanation(explainRes.explanation);
    } catch (e) {
      setExplanation("Battle data processed. Tactical insights available.");
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 >= QUESTION_LIMIT) {
        setGameOver(true);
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
        <div className="flex-1 flex flex-col items-center justify-center p-8 gap-10">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[60px] animate-pulse rounded-full" />
            <div className="w-20 h-20 border-[6px] border-primary/20 border-t-primary rounded-full animate-spin relative z-10" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="font-headline font-black uppercase tracking-[0.4em] text-primary animate-pulse text-xs">Syncing Node</p>
            <p className="text-[10px] text-white/40 font-black uppercase tracking-widest italic">Decrypting Arena Data...</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-6 gap-6 max-w-md mx-auto w-full overflow-hidden">
        {/* HUD Top Bar */}
        <div className="flex items-center justify-between hud-panel shadow-xl">
          <div className="flex flex-col gap-1">
             <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">Combat Progress</span>
             <span className="text-sm font-black font-headline tracking-tight italic">Q {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
          </div>

          <div className="relative flex items-center justify-center">
             <div className={cn(
               "w-14 h-14 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-300 shadow-lg bg-black/20",
               timeLeft < 5 ? "border-destructive animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.4)]" : "border-primary shadow-[0_0_20px_rgba(167,139,250,0.2)]"
             )}>
                <Clock className={cn("w-3 h-3 mb-0.5", timeLeft < 5 ? "text-destructive" : "text-primary")} />
                <span className="text-sm font-black italic leading-none">{timeLeft}</span>
             </div>
          </div>

          <div className="flex flex-col items-end gap-1">
             <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">Earned IQ</span>
             <span className="text-sm font-black font-headline text-secondary italic tracking-tight">{score}</span>
          </div>
        </div>

        {/* Progress HUD Sub Bar */}
        <div className="w-full">
           <SegmentedProgress value={((currentQuestionIndex + 1) / QUESTION_LIMIT) * 100} segments={QUESTION_LIMIT} className="h-4" />
        </div>

        {/* Arena Stage */}
        <div className="flex-1 flex flex-col gap-8 animate-in zoom-in duration-700">
           {/* Question Card */}
           <div className="glass rounded-[2.5rem] p-10 min-h-[220px] flex items-center justify-center text-center relative overflow-hidden border-primary/20 shadow-2xl">
              <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 blur-[80px] rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-secondary/10 blur-[80px] rounded-full translate-x-1/2 translate-y-1/2" />
              <div className="absolute top-4 left-1/2 -translate-x-1/2">
                <div className="bg-primary/10 px-4 py-1 rounded-full border border-primary/20">
                  <span className="text-[8px] font-black uppercase tracking-[0.4em] text-primary/80">{currentQ.category}</span>
                </div>
              </div>
              <p className="text-xl font-black font-headline leading-relaxed relative z-10 italic uppercase tracking-tight">{currentQ.question}</p>
           </div>

           {/* Options Grid */}
           <div className="grid grid-cols-1 gap-4">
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
                      "py-5 px-8 rounded-[1.75rem] glass font-black font-headline text-left transition-all relative overflow-hidden flex items-center justify-between border-white/5 shadow-lg active:scale-95 group",
                      isSelected && "border-primary/60 bg-primary/5",
                      isCorrectOption && "bg-green-500/20 border-green-500/60 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.2)]",
                      isWrongOption && "bg-destructive/20 border-destructive/60 text-destructive shadow-[0_0_20px_rgba(239,68,68,0.2)]",
                      showTruth && !isSelected && "bg-green-500/10 border-green-500/40 text-green-400/80"
                    )}
                  >
                    <span className="relative z-10 italic text-sm">{option}</span>
                    {isSelected && isCorrect === true && <CheckCircle2 className="w-6 h-6 text-green-400 animate-in zoom-in" />}
                    {isSelected && isCorrect === false && <XCircle className="w-6 h-6 text-destructive animate-in zoom-in" />}
                    {showTruth && !isSelected && <CheckCircle2 className="w-5 h-5 text-green-400 opacity-60" />}
                  </button>
                );
              })}
           </div>
        </div>

        {/* Intelligence Report Card */}
        {explanation && (
          <div className="glass rounded-[2rem] p-6 border-primary/40 animate-in slide-in-from-bottom-12 duration-700 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-1 opacity-20">
                <HelpCircle className="w-16 h-16 text-primary rotate-12" />
             </div>
             <div className="flex items-start gap-4 relative z-10">
                <div className="p-3 rounded-2xl bg-primary/15 border border-primary/20 shrink-0 shadow-lg">
                   <Zap className="w-5 h-5 text-primary" />
                </div>
                <div className="space-y-2">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Intelligence Report</h4>
                   <p className="text-xs text-white/90 leading-relaxed italic font-medium">"{explanation}"</p>
                </div>
             </div>
          </div>
        )}

        {/* Tactical HUD Actions */}
        <div className="flex justify-center gap-6 py-6 mt-auto">
           <button className="w-14 h-14 glass rounded-[1.25rem] flex items-center justify-center text-white/20 border-white/5 opacity-50 cursor-not-allowed hover:bg-white/5 transition-all"><Shield className="w-6 h-6" /></button>
           <button className="w-14 h-14 glass rounded-[1.25rem] flex items-center justify-center text-white/20 border-white/5 opacity-50 cursor-not-allowed hover:bg-white/5 transition-all"><Zap className="w-6 h-6" /></button>
           <button className="w-14 h-14 glass rounded-[1.25rem] flex items-center justify-center text-white/20 border-white/5 opacity-50 cursor-not-allowed hover:bg-white/5 transition-all"><SkipForward className="w-6 h-6" /></button>
        </div>
      </div>
    </SceneContainer>
  );
}