import React, { useState } from "react";
import { quizQuestions } from "../data";
import { FocusReading } from "./FocusReading";
import { Sparkles, Brain, CheckCircle2, RotateCcw } from "lucide-react";

interface AdhdQuizProps {
  isBionic: boolean;
  onCtaClick: () => void;
}

export const AdhdQuiz: React.FC<AdhdQuizProps> = ({ isBionic, onCtaClick }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [scores, setScores] = useState<number[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleOptionSelect = (optionIndex: number, score: number, fbText: string, optionText: string) => {
    setSelectedOption(optionIndex);
    setFeedback(fbText);
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    
    const nextScores = [...scores, quizQuestions[currentStep].options[selectedOption].score];
    const nextAnswers = [...answers, quizQuestions[currentStep].options[selectedOption].text];
    
    setScores(nextScores);
    setAnswers(nextAnswers);
    
    setSelectedOption(null);
    setFeedback(null);
    
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setScores([]);
    setAnswers([]);
    setShowResult(false);
    setSelectedOption(null);
    setFeedback(null);
  };

  const totalScore = scores.reduce((sum, score) => sum + score, 0);
  const maxPossibleScore = quizQuestions.length * 3;
  const overloadPercentage = Math.round((totalScore / maxPossibleScore) * 100);

  // Determine user's profile based on scores
  let profileName = "";
  let profileDesc = "";
  let profileAdvice = "";

  if (overloadPercentage >= 80) {
    profileName = "Perfil Tempestade Dopaminérgica 🌪️";
    profileDesc = "Seu cérebro está em constante busca por estímulos intensos. Você vive ciclos extremos de hiperfoco avassalador seguidos por paralisia completa e cansaço profundo.";
    profileAdvice = "Você se beneficiará muito das 'Gavetas de Energia' do Módulo 3, que estruturam as atividades de acordo com seus níveis hormonais diários, sem rigidez.";
  } else if (overloadPercentage >= 55) {
    profileName = "Perfil Paralisia por Sobrecarga ⏳";
    profileDesc = "Sua maior barreira é o início das tarefas. Quando vê uma lista longa, sua mente entra em travamento automático (fuga cognitiva) e busca refúgio em distrações rápidas.";
    profileAdvice = "O protocolo de 'Aquecimento Cognitivo' do Módulo 1 será seu maior aliado para furar a barreira do tédio em apenas 3 minutos.";
  } else {
    profileName = "Perfil Organizador Intuitivo 🧘‍♂️";
    profileDesc = "Você já possui ótimas defesas naturais contra a desorganização, mas sofre fadiga excessiva de decisão para manter as coisas funcionando sob estresse.";
    profileAdvice = "O 'Segundo Cérebro de Atrito Zero' do Módulo 2 automatizará seus processos, economizando até 2 horas por dia de puro esforço mental de retenção.";
  }

  return (
    <div className="bg-slate-900/60 backdrop-blur border border-brand-muted rounded-2xl p-6 md:p-8 shadow-sm max-w-2xl mx-auto transition-all duration-300 hover:shadow-md">
      {!showResult ? (
        <div>
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-mono tracking-widest text-brand-primary uppercase font-semibold">
              PASSO {currentStep + 1} DE {quizQuestions.length}
            </span>
            <div className="h-1.5 w-32 bg-brand-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-brand-primary transition-all duration-300"
                style={{ width: `${((currentStep + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Title */}
          <h3 className="font-display text-xl md:text-2xl font-bold text-brand-text mb-6">
            <FocusReading text={quizQuestions[currentStep].question} isBionic={isBionic} />
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {quizQuestions[currentStep].options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx, opt.score, opt.feedback, opt.text)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 text-sm md:text-base ${
                    isSelected
                      ? "border-brand-primary bg-brand-primary/5 shadow-sm text-brand-text font-medium"
                      : "border-brand-muted hover:border-brand-primary/40 hover:bg-brand-bg text-brand-text/90"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-content-center rounded-full border text-xs font-bold ${
                      isSelected ? "border-brand-primary bg-brand-primary text-white" : "border-brand-muted text-brand-text/50"
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <FocusReading text={opt.text} isBionic={isBionic} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation / Feedback Panel */}
          {feedback && (
            <div className="mb-6 p-4 rounded-xl bg-brand-highlight border border-brand-accent/20 flex gap-3 animate-fade-in">
              <Brain className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-mono font-bold text-brand-accent uppercase block mb-1">Visão Científica</span>
                <p className="text-xs md:text-sm text-brand-text/90 leading-relaxed font-sans">
                  <FocusReading text={feedback} isBionic={isBionic} />
                </p>
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            disabled={selectedOption === null}
            onClick={handleNext}
            className={`w-full py-4 px-6 rounded-xl font-display font-bold text-sm uppercase tracking-wider transition-all duration-200 ${
              selectedOption !== null
                ? "bg-brand-primary text-white shadow-sm hover:bg-brand-primary/90 cursor-pointer"
                : "bg-brand-muted text-brand-text/30 cursor-not-allowed"
            }`}
          >
            {currentStep < quizQuestions.length - 1 ? "Avançar Próxima Pergunta" : "Ver Meu Resultado Personalizado"}
          </button>
        </div>
      ) : (
        <div className="text-center animate-fade-in">
          {/* Results Header */}
          <div className="inline-flex items-center justify-content-center h-16 w-16 rounded-full bg-brand-highlight text-brand-accent mb-4">
            <Sparkles className="h-8 w-8 animate-calm-pulse" />
          </div>
          
          <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-text mb-2">
            Análise Concluída!
          </h3>
          
          <div className="my-6 p-4 md:p-6 bg-brand-bg rounded-2xl border border-brand-muted max-w-md mx-auto">
            <span className="text-xs font-mono font-bold text-brand-accent uppercase tracking-widest block mb-1">
              Índice de Sobrecarga Mental
            </span>
            <div className="text-4xl md:text-5xl font-display font-extrabold text-brand-primary mb-2">
              {overloadPercentage}%
            </div>
            <div className="h-2 w-full bg-brand-muted rounded-full overflow-hidden max-w-xs mx-auto mb-4">
              <div 
                className="h-full bg-brand-primary rounded-full"
                style={{ width: `${overloadPercentage}%` }}
              />
            </div>
            <p className="text-xs text-brand-text/60">
              *Seu cérebro consome cerca de 30% mais energia para sustentar tarefas de baixo interesse imediato.
            </p>
          </div>

          {/* Profile Card */}
          <div className="text-left border border-brand-muted rounded-xl p-5 mb-6 bg-slate-950/60 shadow-sm">
            <span className="text-xs font-mono font-bold text-brand-primary block mb-1 uppercase tracking-wider">Seu Perfil Cognitivo</span>
            <h4 className="font-display font-bold text-lg text-brand-text mb-2 flex items-center gap-2">
              {profileName}
            </h4>
            <p className="text-xs md:text-sm text-brand-text/80 leading-relaxed mb-4">
              <FocusReading text={profileDesc} isBionic={isBionic} />
            </p>
            <div className="p-3 bg-brand-primary/5 rounded-lg border-l-4 border-brand-primary flex gap-2">
              <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
              <p className="text-xs text-brand-text leading-relaxed font-medium">
                <strong>Recomendação do e-book:</strong> <FocusReading text={profileAdvice} isBionic={isBionic} />
              </p>
            </div>
          </div>

          {/* CTA & Restart */}
          <div className="space-y-4">
            <button
              onClick={onCtaClick}
              className="w-full bg-brand-accent text-white py-4 px-8 rounded-xl font-display font-bold text-base md:text-lg uppercase tracking-wider shadow-md hover:bg-brand-accent/90 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              Aplicar Diagnóstico & Garantir Desconto
            </button>
            <button
              onClick={handleRestart}
              className="inline-flex items-center gap-2 text-xs font-mono text-brand-text/50 hover:text-brand-text transition-colors py-2"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Refazer teste de sobrecarga
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
