import React, { useState } from "react";
import { CheckSquare, Square, Award, Sparkles, Flame } from "lucide-react";
import { FocusReading } from "./FocusReading";

interface WinsChecklistProps {
  isBionic: boolean;
  onCtaClick: () => void;
}

export const WinsChecklist: React.FC<WinsChecklistProps> = ({ isBionic, onCtaClick }) => {
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  const winHabits = [
    { id: 1, text: "Beber pelo menos um copo de água ao acordar hoje", points: 10 },
    { id: 2, text: "Colocar um objeto importante de volta no mesmo lugar de sempre", points: 15 },
    { id: 3, text: "Passar 5 minutos organizando os pensamentos sem olhar o celular", points: 20 },
    { id: 4, text: "Levantar da cama no primeiro ou segundo alarme (sem adiar 5 vezes)", points: 25 },
    { id: 5, text: "Completar uma tarefa simples que estava pendente há dias", points: 30 }
  ];

  const handleToggle = (id: number) => {
    if (checkedItems.includes(id)) {
      setCheckedItems(checkedItems.filter((item) => item !== id));
    } else {
      setCheckedItems([...checkedItems, id]);
    }
  };

  const totalPoints = winHabits
    .filter((h) => checkedItems.includes(h.id))
    .reduce((sum, h) => sum + h.points, 0);

  const maxPoints = winHabits.reduce((sum, h) => sum + h.points, 0);
  const progressPercent = Math.round((totalPoints / maxPoints) * 100);

  return (
    <div className="bg-slate-900/60 backdrop-blur border border-brand-muted rounded-2xl p-6 md:p-8 shadow-sm max-w-2xl mx-auto transition-all duration-300 hover:shadow-md">
      <div className="text-center mb-6">
        <div className="inline-flex h-10 w-10 rounded-full bg-brand-highlight text-brand-primary items-center justify-center mb-3">
          <Award className="h-5 w-5 animate-calm-pulse" />
        </div>
        <h3 className="font-display text-xl md:text-2xl font-bold text-brand-text">
          Checklist de Pequenas Vitórias 🏆
        </h3>
        <p className="text-xs md:text-sm text-brand-text/60 mt-1">
          O cérebro TDAH prospera com progresso visual. Marque as ações simples que você já realiza ou tentará hoje para liberar uma dose natural de dopamina!
        </p>
      </div>

      {/* Habits Checklist */}
      <div className="space-y-3 mb-6">
        {winHabits.map((habit) => {
          const isChecked = checkedItems.includes(habit.id);
          return (
            <div
              key={habit.id}
              onClick={() => handleToggle(habit.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 flex items-center justify-between select-none ${
                isChecked
                  ? "border-brand-primary bg-brand-primary/5 shadow-sm scale-[1.01]"
                  : "border-brand-muted hover:border-brand-primary/30 hover:bg-brand-bg"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-brand-primary">
                  {isChecked ? (
                    <CheckSquare className="h-5 w-5 text-brand-primary animate-scale-in" />
                  ) : (
                    <Square className="h-5 w-5 text-brand-text/30" />
                  )}
                </span>
                <p className={`text-xs md:text-sm leading-relaxed ${
                  isChecked ? "text-brand-text font-medium" : "text-brand-text/80"
                }`}>
                  <FocusReading text={habit.text} isBionic={isBionic} />
                </p>
              </div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                isChecked ? "bg-brand-primary text-white" : "bg-brand-muted text-brand-text/50"
              }`}>
                +{habit.points} XP
              </span>
            </div>
          );
        })}
      </div>

      {/* Dynamic Dopamine progress bar */}
      <div className="border-t border-brand-muted pt-6 space-y-4">
        <div className="flex justify-between items-center text-xs font-mono font-bold">
          <span className="text-brand-text/60 uppercase">Nível de Foco do Dia:</span>
          <span className="text-brand-primary uppercase flex items-center gap-1">
            <Flame className="h-3.5 w-3.5" />
            {totalPoints} / {maxPoints} XP ({progressPercent}%)
          </span>
        </div>

        <div className="h-3 w-full bg-brand-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-primary rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {checkedItems.length > 0 ? (
          <div className="p-4 bg-brand-highlight border border-brand-accent/20 rounded-xl flex gap-3 animate-fade-in">
            <Sparkles className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-mono text-brand-accent font-bold uppercase mb-0.5">Dopamina Liberada! 🎉</p>
              <p className="text-xs text-brand-text/90 leading-relaxed">
                Você já possui hábitos produtivos ativos! O e-book <strong>TDAH Descomplicado</strong> não vai forçar você a mudar sua personalidade, mas sim a impulsionar essa energia inicial para estruturar o resto da sua rotina de forma leve.
              </p>
            </div>
          </div>
        ) : (
          <p className="text-[11px] text-brand-text/50 text-center leading-normal">
            Marque uma ou mais ações acima para ver o seu potencial dopaminérgico em ação!
          </p>
        )}

        <button
          onClick={onCtaClick}
          className={`w-full py-4 px-6 rounded-xl font-display font-bold text-sm uppercase tracking-wider transition-all duration-300 mt-2 ${
            checkedItems.length > 0
              ? "bg-brand-accent text-white shadow-md hover:bg-brand-accent/90 hover:scale-[1.02] cursor-pointer"
              : "bg-brand-primary text-white shadow-sm hover:bg-brand-primary/90 cursor-pointer"
          }`}
        >
          {checkedItems.length > 0 ? "Transformar XP em Rotina de Verdade" : "Baixar E-book & Começar Pequenas Vitórias"}
        </button>
      </div>
    </div>
  );
};
