
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SceneContainer } from "@/components/game/SceneContainer";
import { SegmentedProgress } from "@/components/game/SegmentedProgress";
import { adaptiveQuizQuestionGeneration, AdaptiveQuizQuestionGenerationOutput } from "@/ai/flows/adaptive-quiz-question-generation";
import { personalizedAnswerExplanation } from "@/ai/flows/personalized-answer-explanation";
import { useGameData } from "@/hooks/use-game-data";
import { HelpCircle, Zap, Shield, SkipForward, CheckCircle2, XCircle, Clock, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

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
            <div className="w-20 h-20 lg:w-32 lg:h-32 border-[6px] lg:border-[10px] border-primary/20 border-t-primary rounded-full animate-spin relative z-10" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="font-headline font-black uppercase tracking-[0.4em] text-primary animate-pulse text-xs lg:text-sm">Initializing Combat Node</p>
            <p className="text-[10px] lg:text-xs text-white/40 font-black uppercase tracking-widest italic">Syncing Arena Intelligence...</p>
          </div>
        </div>
      </SceneContainer>
    );
  }

  const currentQ = questions[currentQuestionIndex];

  return (
    <SceneContainer>
      <div className="flex-1 flex flex-col p-4 lg:p-8 gap-6 w-full max-w-6xl mx-auto overflow-hidden">
        {/* Arena Top Bar HUD */}
        <div className="flex items-center justify-between hud-panel shadow-xl w-full">
          <div className="flex items-center gap-4">
            <Link href="/play" className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div className="flex flex-col gap-1">
               <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Combat Record</span>
               <span className="text-sm lg:text-lg font-black font-headline tracking-tight italic">Mission Q {currentQuestionIndex + 1}/{QUESTION_LIMIT}</span>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
             <div className={cn(
               "w-14 h-14 lg:w-20 lg:h-20 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-300 shadow-lg bg-black/20",
               timeLeft < 5 ? "border-destructive animate-pulse shadow-[0_0_30px_rgba(239,68,68,0.4)]" : "border-primary shadow-[0_0_30px_rgba(167,139,250,0.2)]"
             )}>
                <Clock className={cn("w-3 h-3 lg:w-4 lg:h-4 mb-0.5", timeLeft < 5 ? "text-destructive" : "text-primary")} />
                <span className="text-sm lg:text-xl font-black italic leading-none">{timeLeft}</span>
             </div>
          </div>

          <div className="flex flex-col items-end gap-1">
             <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Gained Intel IQ</span>
             <span className="text-sm lg:text-lg font-black font-headline text-secondary italic tracking-tight">{score.toLocaleString()}</span>
          </div>
        </div>

        {/* Progress System */}
        <div className="w-full">
           <SegmentedProgress value={((currentQuestionIndex + 1) / QUESTION_LIMIT) * 100} segments={QUESTION_LIMIT} className="h-5" />
        </div>

        {/* Combat Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:items-center animate-in zoom-in duration-700">
           {/* Question Zone */}
           <div className="glass rounded-[3rem] p-8 lg:p-16 min-h-[300px] lg:min-h-[500px] flex flex-col items-center justify-center text-center relative overflow-hidden border-primary/20 shadow-2xl">
              <div className="absolute top-0 left-0 w-48 h-48 bg-primary/10 blur-[100px] rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-secondary/10 blur-[100px] rounded-full translate-x-1/2 translate-y-1/2" />
              <div className="absolute top-8 left-1/2 -translate-x-1/2">
                <div className="bg-primary/10 px-6 py-2 rounded-full border border-primary/20 backdrop-blur-md">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">{currentQ.category}</span>
                </div>
              </div>
              <p className="text-2xl lg:text-4xl font-black font-headline leading-tight relative z-10 italic uppercase tracking-tight">{currentQ.question}</p>
           </div>

           {/* Response Zone */}
           <div className="flex flex-col gap-4">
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
                        "py-6 px-8 rounded-[2rem] glass font-black font-headline text-left transition-all relative overflow-hidden flex items-center justify-between border-white/5 shadow-lg active:scale-98 group lg:hover:scale-[1.02] lg:hover:bg-white/5",
                        isSelected && "border-primary/60 bg-primary/5",
                        isCorrectOption && "bg-green-500/20 border-green-500/60 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.3)]",
                        isWrongOption && "bg-destructive/20 border-destructive/60 text-destructive shadow-[0_0_20px_rgba(239,68,68,0.3)]",
                        showTruth && !isSelected && "bg-green-500/10 border-green-500/40 text-green-400/80"
                      )}
                    >
                      <span className="relative z-10 italic text-sm lg:text-lg">{option}</span>
                      <div className="flex items-center gap-3">
                        {isSelected && isCorrect === true && <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8 text-green-400 animate-in zoom-in" />}
                        {isSelected && isCorrect === false && <XCircle className="w-6 h-6 lg:w-8 lg:h-8 text-destructive animate-in zoom-in" />}
                        {showTruth && !isSelected && <CheckCircle2 className="w-5 h-5 lg:w-7 lg:h-7 text-green-400 opacity-60" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Tactical Report Card */}
              {explanation && (
                <div className="glass rounded-[2.5rem] p-8 border-primary/40 animate-in slide-in-from-bottom-12 duration-700 shadow-2xl relative overflow-hidden mt-4">
                   <div className="absolute top-0 right-0 p-2 opacity-10">
                      <HelpCircle className="w-24 h-24 text-primary rotate-12" />
                   </div>
                   <div className="flex items-start gap-6 relative z-10">
                      <div className="p-4 rounded-2xl bg-primary/15 border border-primary/20 shrink-0 shadow-lg">
                         <Zap className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                         <h4 className="text-[10px] lg:text-xs font-black uppercase tracking-[0.3em] text-primary">Tactical Intelligence Report</h4>
                         <p className="text-xs lg:text-base text-white/90 leading-relaxed italic font-medium">"{explanation}"</p>
                      </div>
                   </div>
                </div>
              )}
           </div>
        </div>

        {/* Tactical Actions HUD */}
        <div className="flex justify-center lg:justify-end gap-6 py-8">
           <button className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-white/20 border-white/5 opacity-50 cursor-not-allowed group transition-all"><Shield className="w-7 h-7 group-hover:scale-110" /></button>
           <button className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-white/20 border-white/5 opacity-50 cursor-not-allowed group transition-all"><Zap className="w-7 h-7 group-hover:scale-110" /></button>
           <button className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-white/20 border-white/5 opacity-50 cursor-not-allowed group transition-all"><SkipForward className="w-7 h-7 group-hover:scale-110" /></button>
        </div>
      </div>
    </SceneContainer>
  );
}
