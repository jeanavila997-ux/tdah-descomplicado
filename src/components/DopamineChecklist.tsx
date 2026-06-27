import React, { useState } from "react";
import { checklistItems } from "../data";
import { FocusReading } from "./FocusReading";
import { CheckSquare, Square, ShieldCheck, HelpCircle } from "lucide-react";

interface DopamineChecklistProps {
  isBionic: boolean;
}

export const DopamineChecklist: React.FC<DopamineChecklistProps> = ({ isBionic }) => {
  const [selectedStruggles, setSelectedStruggles] = useState<number[]>([]);

  const handleToggle = (id: number) => {
    if (selectedStruggles.includes(id)) {
      setSelectedStruggles(selectedStruggles.filter((x) => x !== id));
    } else {
      setSelectedStruggles([...selectedStruggles, id]);
    }
  };

  // Select all helper
  const handleSelectAll = () => {
    if (selectedStruggles.length === checklistItems.length) {
      setSelectedStruggles([]);
    } else {
      setSelectedStruggles(checklistItems.map((item) => item.id));
    }
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur border border-brand-muted rounded-2xl p-6 md:p-8 shadow-sm max-w-2xl mx-auto transition-all duration-300 hover:shadow-md">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-widest">
            Mapeamento Dopaminérgico 🎯
          </span>
          <h3 className="font-display text-xl md:text-2xl font-bold text-brand-text mt-1">
            Quais dessas batalhas você luta diariamente?
          </h3>
          <p className="text-xs md:text-sm text-brand-text/60 mt-1">
            Selecione uma ou mais opções abaixo e descubra sua cura neuro-compatível.
          </p>
        </div>
        <button
          onClick={handleSelectAll}
          className="text-xs font-mono font-bold text-brand-primary hover:text-brand-primary/80 transition-colors border border-brand-primary/20 hover:border-brand-primary bg-brand-primary/5 px-3 py-1.5 rounded-lg whitespace-nowrap"
        >
          {selectedStruggles.length === checklistItems.length ? "Limpar Seleções" : "Selecionar Todas"}
        </button>
      </div>

      {/* Checklist items */}
      <div className="space-y-3 mb-6">
        {checklistItems.map((item) => {
          const isSelected = selectedStruggles.includes(item.id);
          return (
            <div
              key={item.id}
              onClick={() => handleToggle(item.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 flex items-start gap-3 select-none ${
                isSelected
                  ? "border-brand-primary bg-brand-primary/5 shadow-sm scale-[1.01]"
                  : "border-brand-muted hover:border-brand-primary/30 hover:bg-brand-bg"
              }`}
            >
              <button className="mt-0.5 shrink-0 transition-all duration-200 text-brand-primary">
                {isSelected ? (
                  <CheckSquare className="h-5 w-5 text-brand-primary animate-scale-in" />
                ) : (
                  <Square className="h-5 w-5 text-brand-text/30" />
                )}
              </button>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                    isSelected ? "bg-brand-primary text-white border-brand-primary" : "bg-brand-muted text-brand-text/50 border-brand-muted"
                  }`}>
                    {item.tag}
                  </span>
                </div>
                <p className={`text-sm md:text-base leading-relaxed ${
                  isSelected ? "text-brand-text font-medium" : "text-brand-text/85"
                }`}>
                  <FocusReading text={item.struggle} isBionic={isBionic} />
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Solutions panel dynamically rendering according to selection */}
      <div className="border-t border-brand-muted pt-6">
        {selectedStruggles.length > 0 ? (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-2 text-brand-primary">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider">Soluções Ativadas ({selectedStruggles.length})</span>
            </div>
            
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 no-scrollbar">
              {checklistItems
                .filter((item) => selectedStruggles.includes(item.id))
                .map((item) => (
                  <div key={item.id} className="p-3.5 bg-brand-highlight/40 border border-brand-accent/15 rounded-xl flex gap-3">
                    <span className="text-sm font-bold text-brand-accent shrink-0 font-mono">⚡</span>
                    <div>
                      <p className="text-xs font-mono text-brand-accent uppercase font-bold mb-0.5">{item.tag}</p>
                      <p className="text-xs md:text-sm text-brand-text/90 leading-relaxed">
                        <FocusReading text={item.solution} isBionic={isBionic} />
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ) : (
          <div className="py-6 text-center text-brand-text/40 flex flex-col items-center justify-content-center">
            <HelpCircle className="h-8 w-8 mb-2 stroke-1 opacity-70" />
            <p className="text-xs font-mono font-semibold uppercase tracking-wider">
              Nenhuma dificuldade selecionada
            </p>
            <p className="text-[11px] max-w-xs mx-auto mt-1 leading-normal">
              Selecione as lutas em que você se reconhece para gerar as rotas de escape personalizadas do e-book.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
