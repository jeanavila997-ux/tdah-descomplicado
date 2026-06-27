import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Timer, Volume2, VolumeX, Sparkles, CheckCircle2 } from "lucide-react";
import { FocusReading } from "./FocusReading";

interface AutoFocusTimerProps {
  isBionic: boolean;
}

export const AutoFocusTimer: React.FC<AutoFocusTimerProps> = ({ isBionic }) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60); // 25 minutes standard Pomodoro
  const [isActive, setIsActive] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (isActive && secondsLeft > 0) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (!isActive && timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, secondsLeft]);

  const handleTimerComplete = () => {
    setIsActive(false);
    setIsCompleted(true);
    if (timerRef.current) clearInterval(timerRef.current);
    
    // Play a gentle wind-chime or sweet bell sound instead of a loud beep
    if (soundEnabled && audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch((err) => console.log("Audio play blocked by browser:", err));
    }
  };

  const handleTogglePlay = () => {
    setIsCompleted(false);
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setSecondsLeft(25 * 60);
    setIsCompleted(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleQuickSet = (minutes: number) => {
    setIsActive(false);
    setSecondsLeft(minutes * 60);
    setIsCompleted(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progressPercent = ((25 * 60 - secondsLeft) / (25 * 60)) * 100;

  return (
    <div className="bg-slate-900/60 backdrop-blur border border-brand-muted rounded-2xl p-6 shadow-sm max-w-md mx-auto transition-all duration-300 hover:shadow-md text-center">
      {/* Hidden Audio Chime */}
      <audio 
        ref={audioRef}
        src="https://assets.mixkit.co/active_storage/sfx/2019/2019-84.wav" // Gentle, crisp organic bell chime
        preload="auto"
      />

      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-mono font-bold uppercase tracking-wider">
          <Timer className="h-3.5 w-3.5" />
          <span>Timer de Foco Assistido</span>
        </span>
        <h3 className="font-display text-lg font-bold text-brand-text mt-2">
          Sua Sessão de Leitura Calma
        </h3>
        <p className="text-xs text-brand-text/60 mt-0.5">
          Reserve 25 minutos para absorver o conteúdo livre de estresse ou interrupções.
        </p>
      </div>

      {/* Main Timer Display */}
      <div className="relative py-6 flex flex-col items-center justify-center">
        {/* Progress Circle Representation */}
        <div className="text-5xl md:text-6xl font-display font-extrabold text-brand-text tracking-tighter mb-2 font-mono">
          {formatTime(secondsLeft)}
        </div>
        
        {/* Mini progress line indicator */}
        <div className="h-1.5 w-40 bg-brand-muted rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-brand-primary rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Quick Session Settings (ADHD Friendly Presets) */}
      <div className="flex justify-center gap-2 mb-6">
        <button
          onClick={() => handleQuickSet(5)}
          className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition-colors ${
            secondsLeft === 5 * 60
              ? "bg-brand-primary/10 border-brand-primary text-brand-primary"
              : "border-brand-muted text-brand-text/50 hover:bg-brand-bg"
          }`}
        >
          Leitura Rápida (5m)
        </button>
        <button
          onClick={() => handleQuickSet(15)}
          className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition-colors ${
            secondsLeft === 15 * 60
              ? "bg-brand-primary/10 border-brand-primary text-brand-primary"
              : "border-brand-muted text-brand-text/50 hover:bg-brand-bg"
          }`}
        >
          Absorção Média (15m)
        </button>
        <button
          onClick={() => handleQuickSet(25)}
          className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition-colors ${
            secondsLeft === 25 * 60
              ? "bg-brand-primary/10 border-brand-primary text-brand-primary"
              : "border-brand-muted text-brand-text/50 hover:bg-brand-bg"
          }`}
        >
          Foco Pleno (25m)
        </button>
      </div>

      {/* Action Controls */}
      <div className="flex justify-center items-center gap-4 mb-4">
        {/* Sound toggle */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-2.5 rounded-xl border transition-colors ${
            soundEnabled 
              ? "bg-brand-highlight text-brand-primary border-brand-primary/10" 
              : "bg-brand-bg text-brand-text/40 border-brand-muted"
          }`}
          title={soundEnabled ? "Sino ativado no fim" : "Sino desativado no fim"}
        >
          {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={handleTogglePlay}
          className="bg-brand-primary text-brand-bg py-3 px-8 rounded-xl font-display font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-brand-primary/90 transition-all shadow-md active:scale-95"
        >
          {isActive ? (
            <>
              <Pause className="h-4 w-4" />
              <span>Pausar</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-current" />
              <span>Iniciar Foco</span>
            </>
          )}
        </button>

        {/* Reset */}
        <button
          onClick={handleReset}
          className="p-2.5 rounded-xl border border-brand-muted bg-brand-bg text-brand-text/50 hover:text-brand-text transition-colors"
          title="Reiniciar Timer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Status Feedback Panel */}
      {isCompleted && (
        <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl flex gap-2 items-start text-left animate-fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-[11px] font-bold text-emerald-800 uppercase font-mono">Micro-Vitória Registrada! 🎉</p>
            <p className="text-[11px] text-emerald-800/80 leading-normal">
              Sua mente se manteve focada. Seu cérebro acumulou energia calma para ler e decidir.
            </p>
          </div>
        </div>
      )}

      {isActive && (
        <div className="p-3 bg-brand-highlight/50 border border-brand-accent/15 rounded-xl flex gap-2 items-start text-left animate-fade-in">
          <Sparkles className="h-4 w-4 text-brand-accent shrink-0 mt-0.5 animate-spin" style={{ animationDuration: "4s" }} />
          <div>
            <p className="text-[11px] font-bold text-brand-accent uppercase font-mono">Foco Profundo Ativo</p>
            <p className="text-[11px] text-brand-text/70 leading-normal">
              Evite trocar de aba ou verificar notificações. Deixe a mente desacelerar e absorver o conhecimento.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
