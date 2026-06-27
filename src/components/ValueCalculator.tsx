import React, { useState } from "react";
import { FocusReading } from "./FocusReading";
import { TrendingDown, ShieldAlert, Sparkles } from "lucide-react";

interface ValueCalculatorProps {
  isBionic: boolean;
}

export const ValueCalculator: React.FC<ValueCalculatorProps> = ({ isBionic }) => {
  const [hours, setHours] = useState<number>(3);
  const [hourlyRate, setHourlyRate] = useState<number>(40);

  const daysPerMonth = 22; // Working days
  const monthlyLeak = hours * hourlyRate * daysPerMonth;
  const yearlyLeak = monthlyLeak * 12;

  // Let's compare with the eBook pricing
  const ebookPrice = 47.00;
  const leakCoverageRatio = Math.round(monthlyLeak / ebookPrice);

  return (
    <div className="bg-slate-900/60 backdrop-blur border border-brand-muted rounded-2xl p-6 md:p-8 shadow-sm max-w-2xl mx-auto transition-all duration-300 hover:shadow-md">
      <div className="text-center mb-6">
        <span className="text-xs font-mono font-bold text-brand-accent uppercase tracking-widest bg-brand-highlight px-3 py-1 rounded-full border border-brand-accent/20">
          Calculadora de Custo Cognitivo ⏳
        </span>
        <h3 className="font-display text-xl md:text-2xl font-bold text-brand-text mt-3">
          Quanto Custa a sua Procrastinação?
        </h3>
        <p className="text-xs md:text-sm text-brand-text/60 mt-1">
          Arraste os controles abaixo para calcular o impacto financeiro da perda de foco.
        </p>
      </div>

      <div className="space-y-6 mb-8">
        {/* Slider 1: Hours */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-brand-text/80">
              Horas perdidas por dia com distrações:
            </span>
            <span className="text-base font-bold font-mono text-brand-primary">
              {hours} {hours === 1 ? "hora" : "horas"}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="8"
            step="1"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full h-2 bg-brand-muted rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
          <div className="flex justify-between text-[10px] text-brand-text/40 font-mono mt-1">
            <span>1h (Mínimo)</span>
            <span>4h (Média TDAH)</span>
            <span>8h (Sério bloqueio)</span>
          </div>
        </div>

        {/* Slider 2: Hourly Rate */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-brand-text/80">
              Seu valor/hora aproximado (ou desejado):
            </span>
            <span className="text-base font-bold font-mono text-brand-primary">
              R$ {hourlyRate},00/h
            </span>
          </div>
          <input
            type="range"
            min="15"
            max="180"
            step="5"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value))}
            className="w-full h-2 bg-brand-muted rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
          <div className="flex justify-between text-[10px] text-brand-text/40 font-mono mt-1">
            <span>R$ 15/h</span>
            <span>R$ 80/h</span>
            <span>R$ 180/h+</span>
          </div>
        </div>
      </div>

      {/* Results Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Loss 1 */}
        <div className="p-4 rounded-xl bg-brand-bg border border-brand-muted flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="h-4 w-4 text-brand-accent" />
            <span className="text-xs font-mono font-bold text-brand-text/70 uppercase">Vazamento Mensal</span>
          </div>
          <div>
            <span className="text-2xl md:text-3xl font-display font-extrabold text-brand-accent">
              R$ {monthlyLeak.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <p className="text-[11px] text-brand-text/50 mt-1 leading-normal">
              Dinheiro que escorre pelo ralo devido a dispersões involuntárias e paralisia.
            </p>
          </div>
        </div>

        {/* Loss 2 */}
        <div className="p-4 rounded-xl bg-brand-bg border border-brand-muted flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <ShieldAlert className="h-4 w-4 text-brand-accent" />
            <span className="text-xs font-mono font-bold text-brand-text/70 uppercase">Prejuízo Anual</span>
          </div>
          <div>
            <span className="text-2xl md:text-3xl font-display font-extrabold text-brand-accent/80">
              R$ {yearlyLeak.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <p className="text-[11px] text-brand-text/50 mt-1 leading-normal">
              O custo invisível de não domar as fraquezas da procrastinação crônica do TDAH.
            </p>
          </div>
        </div>
      </div>

      {/* Persuasion Callout */}
      <div className="bg-brand-highlight/70 border border-brand-accent/20 rounded-xl p-4 flex gap-3">
        <Sparkles className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
        <p className="text-xs md:text-sm text-brand-text/90 leading-relaxed font-sans">
          <FocusReading
            text={`Com apenas R$ 47,00 (menos que uma pizza), você adquire o e-book TDAH Descomplicado. O investimento se paga totalmente se você recuperar míseras ${Math.ceil(47 / hourlyRate)} horas de trabalho no mês inteiro.`}
            isBionic={isBionic}
          />{" "}
          <strong>
            {leakCoverageRatio > 0 &&
              `Seu vazamento mensal atual pagaria o e-book exatamente ${leakCoverageRatio} vezes por mês!`}
          </strong>
        </p>
      </div>
    </div>
  );
};
