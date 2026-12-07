import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Brain, 
  CheckCircle2, 
  Zap, 
  Award, 
  Lock, 
  ShieldCheck, 
  ArrowRight, 
  ChevronDown, 
  BookOpen, 
  Clock, 
  HelpCircle, 
  Volume2, 
  VolumeX, 
  SlidersHorizontal,
  FileText,
  Activity,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  AlertCircle,
  TrendingUp,
  Headphones
} from "lucide-react";

import { FocusReading } from "./components/FocusReading";
import { AdhdQuiz } from "./components/AdhdQuiz";
import { ValueCalculator } from "./components/ValueCalculator";
import { DopamineChecklist } from "./components/DopamineChecklist";
import { WinsChecklist } from "./components/WinsChecklist";
import { AutoFocusTimer } from "./components/AutoFocusTimer";
import { CheckoutModal } from "./components/CheckoutModal";
import { buildCheckoutUrl } from "./checkout";
import { benefitItems, kitModules, testimonials, faqItems } from "./data";

import coverImage from "./assets/images/capa-ebook.webp";
import binauralAudio from "./assets/binaural.flac";
import brownNoiseAudio from "./assets/brown_noise.flac";
import whiteNoiseAudio from "./assets/white_noise.flac";
import gammaAudio from "./assets/gamma_40hz.flac";

const AUDIO_TRACKS = [
  { id: "binaural", name: "Frequência Alfa (10Hz)", src: binauralAudio, desc: "Ondas binaurais para relaxamento mental e foco ativo." },
  { id: "gamma", name: "Ondas Gama (40Hz)", src: gammaAudio, desc: "Binaural de alta frequência recomendado para foco cognitivo intenso." },
  { id: "brown", name: "Ruído Marrom Profundo", src: brownNoiseAudio, desc: "Som grave e denso, perfeito para silenciar pensamentos acelerados." },
  { id: "white", name: "Som de Chuva Suave", src: whiteNoiseAudio, desc: "Ruído rosa modulado para isolamento acústico natural." }
];

// Try to resolve the generated cover mockup, fallback to visual component if needed
const coverImagePath = coverImage;

export default function App() {
  // Cognitive States
  const [isBionic, setIsBionic] = useState<boolean>(false); // Standard uniform typography by default
  const [isHyperfocus, setIsHyperfocus] = useState<boolean>(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioVolume, setAudioVolume] = useState<number>(0.5);
  const [activeTrackId, setActiveTrackId] = useState<string>("binaural");
  const [imageError, setImageError] = useState<boolean>(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  // Sync volume to audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = audioVolume;
    }
  }, [audioVolume, isAudioPlaying]);

  // Interactive UI States
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [expandedModule, setExpandedModule] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  // Track scroll for the focus progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper to open checkout and trigger positive feedback
  const handleOpenCheckout = () => {
    window.fbq?.("track", "InitiateCheckout");
    // Mesma aba: evita bloqueio de pop-up (navegador do Instagram/Facebook).
    // Pequeno atraso para o evento InitiateCheckout sair antes da navegação.
    setTimeout(() => {
      window.location.href = buildCheckoutUrl();
    }, 300);
  };

  const toggleModule = (id: number) => {
    setExpandedModule(expandedModule === id ? null : id);
  };

  const toggleFaq = (id: number) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  return (
    <div className={`min-h-screen font-sans bg-brand-bg text-brand-text selection:bg-brand-primary/25 transition-all duration-500 ${
      isHyperfocus ? "text-lg leading-relaxed antialiased" : "text-base"
    }`}>
      
      {/* 1. FOCUS PROGRESS BAR */}
      <div className="fixed top-0 left-0 w-full h-1 bg-brand-muted z-9999">
        <div 
          className="h-full bg-brand-primary transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 3. COGNITIVE CONTROL PANEL (FLOATING DOCK) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-999 bg-white/80 backdrop-blur-lg border border-brand-muted/70 py-2.5 px-4 rounded-2xl shadow-2xl flex items-center gap-4 max-w-[95vw] transition-all hover:border-brand-primary/20">
        {/* Bionic Toggle */}
        <button
          onClick={() => setIsBionic(!isBionic)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all duration-300 ${
            isBionic 
              ? "bg-brand-primary text-white shadow-sm" 
              : "bg-brand-bg text-brand-text/60 hover:text-brand-text hover:bg-brand-muted"
          }`}
          title="Ativar/desativar destaque bionico para leitura rápida"
        >
          <Zap className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Leitura Biônica</span>
          <span className="sm:hidden">Biônico</span>
        </button>

        {/* Hyperfocus Toggle */}
        <button
          onClick={() => setIsHyperfocus(!isHyperfocus)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all duration-300 ${
            isHyperfocus 
              ? "bg-brand-accent text-white shadow-sm animate-calm-pulse" 
              : "bg-brand-bg text-brand-text/60 hover:text-brand-text hover:bg-brand-muted"
          }`}
          title="Ativar Modo Hiperfoco: Simplifica o design e aumenta fontes para concentração máxima"
        >
          <Brain className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Modo Hiperfoco</span>
          <span className="sm:hidden">Hiperfoco</span>
        </button>

        {/* Focus Timer Anchor */}
        <a
          href="#timer-sessao"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase bg-brand-bg text-brand-text/60 hover:text-brand-text hover:bg-brand-muted transition-all duration-300 border border-transparent hover:border-brand-muted"
          title="Ir para o Timer de Foco de Leitura"
        >
          <Clock className="h-3.5 w-3.5 text-brand-primary" />
          <span className="hidden sm:inline">Timer de Leitura</span>
          <span className="sm:hidden">Timer</span>
        </a>

        <span className="h-5 w-px bg-brand-muted" />

        {/* Ambient Sound / Audio Player */}
        <button
          onClick={() => setIsAudioPlaying(!isAudioPlaying)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all duration-300 ${
            isAudioPlaying 
              ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/30" 
              : "bg-brand-bg text-brand-text/60 hover:text-brand-text hover:bg-brand-muted"
          }`}
          title="Ruído Branco Calmo de fundo para isolamento acústico"
        >
          {isAudioPlaying ? <Volume2 className="h-3.5 w-3.5 animate-bounce" /> : <VolumeX className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{isAudioPlaying ? "Ruído Ativo" : "Ruído Foco"}</span>
          <span className="sm:hidden">Ruído</span>
        </button>
      </div>

      {/* AMBIENT AUDIO BAR (SIMULATOR FOR COGNITIVE REWARD) */}
      <AnimatePresence>
        {isAudioPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-20 right-6 z-99 bg-brand-text/95 backdrop-blur-md text-white/90 p-4 rounded-xl shadow-xl max-w-xs border border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded bg-brand-primary/20 flex items-center justify-content-center">
                <Headphones className="h-4 w-4 text-brand-primary" />
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-mono font-bold text-brand-primary uppercase tracking-wider block">ÁUDIO DE FOCO</span>
                <span className="text-xs font-bold block truncate">{AUDIO_TRACKS.find(t => t.id === activeTrackId)?.name}</span>
              </div>
              <button 
                onClick={() => setIsAudioPlaying(false)}
                className="text-xs hover:text-brand-accent font-mono"
              >
                Desligar
              </button>
            </div>
            {/* Ambient Audio Element */}
            <audio 
              ref={audioRef}
              src={AUDIO_TRACKS.find(t => t.id === activeTrackId)?.src} 
              autoPlay 
              loop 
              style={{ display: "none" }} 
            />
            
            <div className="mt-4 space-y-3">
              <select 
                value={activeTrackId}
                onChange={(e) => setActiveTrackId(e.target.value)}
                className="w-full bg-black/20 border border-white/20 rounded-md text-xs p-1.5 text-white/90 focus:outline-none focus:border-brand-primary cursor-pointer"
              >
                {AUDIO_TRACKS.map(t => (
                  <option key={t.id} value={t.id} className="bg-brand-text text-white">
                    {t.name}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2">
                <VolumeX className="h-3 w-3 text-white/50" />
                <input 
                  type="range" 
                  min="0" max="1" step="0.01" 
                  value={audioVolume}
                  onChange={(e) => setAudioVolume(parseFloat(e.target.value))}
                  className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                />
                <Volume2 className="h-3 w-3 text-white/50" />
              </div>
            </div>
            <p className="text-[9px] text-white/50 mt-2">
              *{AUDIO_TRACKS.find(t => t.id === activeTrackId)?.desc}
            </p>
            <p className="text-[9px] text-white/60 mt-1">
              ⚠️ Recurso de relaxamento e ambiente. A pesquisa científica sobre binaurais ainda é preliminar — use como comodidade, não como terapia.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. MAIN NAVIGATION (ULTRA-MINIMAL) */}
      <header className="py-6 px-6 md:px-12 max-w-7xl mx-auto flex justify-between items-center bg-transparent relative z-10">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-brand-primary flex items-center justify-content-center text-white font-display font-extrabold text-lg">
            SA
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-brand-text">Sistema Atrito Zero</span>
        </div>
        
        {/* Safe navigation anchor focusing purely on buying to bypass decision paralysis */}
        <button
          onClick={() => {
            window.fbq?.("track", "InitiateCheckout");
            setIsCheckoutOpen(true);
          }}
          className="text-xs font-mono font-bold tracking-wider uppercase text-brand-primary hover:text-brand-primary/80 transition-all border-b border-brand-primary/30 hover:border-brand-primary"
        >
          Ir Direto para o Kit ⚡
        </button>
      </header>

      {/* 5. HERO SECTION (BENTO-GRID CONSTRAINTS) */}
      <section className="pt-8 pb-16 px-6 md:px-12 max-w-7xl mx-auto relative overflow-hidden">
        {/* Beautiful Calming Background Gradients (Hidable in Hyperfocus Mode) */}
        {!isHyperfocus && (
          <div className="absolute top-1/4 right-0 -translate-y-1/2 w-80 h-80 bg-brand-primary/5 rounded-full blur-3xl -z-10" />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-xs font-mono font-bold text-brand-primary tracking-wide">
              <Brain className="h-3.5 w-3.5" />
              <span>SISTEMA DE ORGANIZAÇÃO NEURO-COMPATÍVEL</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-text leading-[1.1] tracking-tight">
              O sistema de produtividade desenhado{" "}
              <span className="text-brand-primary relative inline-block">
                PARA o seu cérebro — não contra ele.
                {!isHyperfocus && <span className="absolute left-0 bottom-1 w-full h-1 bg-brand-accent/30 rounded-full" />}
              </span>
            </h1>

            <p className="text-base md:text-lg text-brand-text/80 leading-relaxed max-w-2xl font-light">
              <FocusReading 
                text="Pare de se culpar por não conseguir usar agendas tradicionais rígidas. O Sistema Atrito Zero foi desenhado do zero para mentes aceleradas — com ou sem laudo de TDAH — que precisam de atrito zero, recompensas rápidas de dopamina e flexibilidade absoluta." 
                isBionic={isBionic} 
              />
            </p>

            {/* Quick Benefits Badges */}
            <div className="grid grid-cols-2 gap-4 max-w-md pt-2">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0" />
                <span className="text-xs md:text-sm font-semibold text-brand-text/80">Capítulos curtos</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0" />
                <span className="text-xs md:text-sm font-semibold text-brand-text/80">Acesso Vitalício Imediato</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0" />
                <span className="text-xs md:text-sm font-semibold text-brand-text/80">Modelos Prontos Inclusos</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0" />
                <span className="text-xs md:text-sm font-semibold text-brand-text/80">Reembolso em 7 dias</span>
              </div>
            </div>

            {/* Main CTA */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 max-w-lg">
              <button
                onClick={handleOpenCheckout}
                className="flex-1 bg-brand-accent hover:bg-brand-accent/90 text-white font-display font-bold py-4 px-8 rounded-xl text-base uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] shadow-md hover:shadow-lg flex items-center justify-content-center gap-2 cursor-pointer"
              >
                <span>Garantir Meu Kit por R$ 47</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              
              <a
                href="#diagnostico"
                className="flex-1 bg-white hover:bg-slate-50 text-brand-text border border-brand-muted font-display font-bold py-4 px-8 rounded-xl text-sm uppercase tracking-wider transition-colors flex items-center justify-content-center gap-2 text-center"
              >
                <span>Fazer Teste de Sobrecarga</span>
              </a>
            </div>

            {/* Risk Free Guarantee indicator */}
            <div className="flex items-center gap-2 text-xs text-brand-text/50 font-mono">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Garantia de Adaptação de 7 dias · Compra segura Cakto</span>
            </div>

          </div>

          {/* Hero Mockup Image Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm w-full">
              {/* Calm pulse shadow effect */}
              {!isHyperfocus && (
                <div className="absolute inset-0 bg-brand-primary/10 rounded-3xl blur-2xl -z-10 group-hover:scale-105 transition-transform duration-500" />
              )}
              
              <div className="bg-white/80 backdrop-blur border border-brand-muted p-4 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                {!imageError ? (
                  <img
                    src={coverImagePath}
                    alt="Livro Digital Sistema Atrito Zero"
                    onError={() => setImageError(true)}
                    className="w-full h-auto rounded-2xl object-cover border border-brand-muted"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  /* Highly beautiful CSS fallback in case of loading error */
                  <div 
                    id="image-fallback" 
                    className="w-full aspect-3/4 bg-linear-to-br from-brand-primary to-brand-text text-white rounded-2xl flex flex-col justify-between p-8 text-left"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono tracking-widest text-brand-accent uppercase font-bold bg-white/10 px-2.5 py-1 rounded-full">SISTEMA COMPLETO</span>
                      <h3 className="font-display font-extrabold text-3xl leading-tight">SISTEMA ATRITO ZERO</h3>
                      <p className="text-xs font-light text-white/70">O Manual da Produtividade Sem Ansiedade</p>
                    </div>
                    <div className="border-t border-white/15 pt-4 flex justify-between items-center">
                      <div>
                        <p className="text-[9px] font-mono uppercase text-white/50">Neuro-Arquitetura</p>
                        <p className="text-xs font-semibold">TDAH Otimizado</p>
                      </div>
                      <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-content-center font-bold text-sm">SA</div>
                    </div>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-brand-muted flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1.5 text-brand-text/70">
                    <BookOpen className="h-4 w-4 text-brand-primary" />
                    <span className="font-medium">1 eBook + 3 Bônus Inclusos</span>
                  </div>
                  <span className="text-brand-accent font-bold font-mono uppercase text-[10px] tracking-wider px-2 py-0.5 rounded bg-brand-highlight border border-brand-accent/25">PDF + Planilhas + Áudios</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. COGNITIVE CLUTTER WARNING SECTION (IMMEDIATE PERSUASION) */}
      <section className="py-12 bg-brand-muted/30 border-y border-brand-muted">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <div className="inline-flex h-10 w-10 rounded-full bg-brand-accent/10 text-brand-accent items-center justify-content-center">
            <AlertCircle className="h-5 w-5" />
          </div>
          <h2 className="font-display text-xl md:text-2xl font-bold text-brand-text">
            O problema NÃO é a sua força de vontade. É o seu sistema.
          </h2>
          <p className="text-sm md:text-base text-brand-text/70 max-w-2xl mx-auto font-light leading-relaxed">
            <FocusReading
              text="Agendas tradicionais foram feitas por pessoas neurotípicas para pessoas neurotípicas. Tentar seguir um planejamento mecânico rígido gera ansiedade e culpa instantânea no cérebro TDAH, levando à procrastinação protetora. Nosso sistema joga A FAVOR da sua química cerebral, não contra ela."
              isBionic={isBionic}
            />
          </p>
        </div>
      </section>

      {/* 7. DIAGNOSTIC INTERACTIVE SECTION */}
      <section id="diagnostico" className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-widest">AUTOAVALIAÇÃO COGNITIVA</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-text">
            Teste de Sobrecarga Dopaminérgica 🧠
          </h2>
          <p className="text-sm md:text-base text-brand-text/60 max-w-xl mx-auto">
            Identifique onde seu cérebro mais perde energia de foco hoje. Responda em 30 segundos.
          </p>
          <p className="text-xs text-brand-text/50 max-w-xl mx-auto mt-2">
            ⚠️ Quiz de autoconhecimento. Não é instrumento diagnóstico.
          </p>
        </div>

        <AdhdQuiz isBionic={isBionic} onCtaClick={handleOpenCheckout} />
      </section>

      {/* 8. BENEFITS BENTO SECTION */}
      <section className="py-16 bg-slate-50 border-y border-brand-muted">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-widest">DIFERENCIAIS DO MÉTODO</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-text">
              Neuro-Estratégias Desenhadas para TDAH
            </h2>
            <p className="text-sm md:text-base text-brand-text/60 max-w-xl mx-auto">
              Cada conceito do kit é acoplado a uma barreira física de atrito zero para não cansar sua atenção.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefitItems.map((item) => (
              <div 
                key={item.id} 
                className="p-6 rounded-2xl border border-brand-muted bg-white hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="h-12 w-12 rounded-xl bg-brand-primary/5 flex items-center justify-content-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                    {item.emoji}
                  </div>
                  <h3 className="font-display font-bold text-base md:text-lg text-brand-text mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-brand-text/70 leading-relaxed font-light mb-4">
                    <FocusReading text={item.description} isBionic={isBionic} />
                  </p>
                </div>
                <div className="pt-3 border-t border-brand-muted flex items-center gap-2 text-[11px] font-mono text-brand-primary font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary animate-pulse" />
                  <span>{item.focusPoint}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. INTERACTIVE STRUGGLES MAP CHECKLIST */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-widest">MAPA DE ROTAS DE ESCAPE</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-text">
            O Que Te Trava no Dia a Dia? 🎯
          </h2>
          <p className="text-sm md:text-base text-brand-text/60 max-w-xl mx-auto">
            Clique nas suas principais dificuldades diárias e veja em tempo real como o kit te resgata de cada uma delas.
          </p>
        </div>

        <DopamineChecklist isBionic={isBionic} />
      </section>

      {/* 9.5. INTERACTIVE AUTO-FOCUS TIMER SESSÃO */}
      <section id="timer-sessao" className="py-16 bg-brand-highlight/20 border-y border-brand-muted relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4 text-left">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-mono font-bold uppercase tracking-wider">
              <Clock className="h-3 w-3 animate-pulse" />
              <span>Sessão Controlada</span>
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-brand-text leading-tight">
              Timer de Auto-Foco do Leitor ⏱️
            </h2>
            <p className="text-xs md:text-sm text-brand-text/70 leading-relaxed font-light">
              <FocusReading
                text="Para mentes com TDAH, a passagem do tempo é invisível ('agora' vs. 'não agora'). Use nosso Timer de Auto-Foco integrado para marcar 25 minutos de atenção livre de culpas e interrupções. Quando o tempo acabar, um sino suave indicará que você completou sua meta cognitiva com sucesso."
                isBionic={isBionic}
              />
            </p>
            <div className="flex flex-col gap-2.5 pt-2 text-xs text-brand-text/80">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-accent shrink-0" />
                <span><strong>Sem bips estressantes:</strong> O final é sinalizado por um sino calmo.</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-primary shrink-0" />
                <span><strong>Sessões ajustáveis:</strong> Escolha 5m, 15m ou os 25m clássicos.</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <AutoFocusTimer isBionic={isBionic} />
          </div>
        </div>
      </section>

      {/* 10. CURRICULUM ACCORDION (REDUCING INFORMATION OVERLOAD) */}
      <section className="py-16 bg-slate-50 border-y border-brand-muted">
        <div className="max-w-3xl mx-auto px-6">
          
          <div className="text-center mb-10 space-y-2">
            <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-widest">CONTEÚDO DO MÉTODO</span>
            <h2 className="font-display text-3xl font-extrabold text-brand-text">
              Por Dentro do Sistema Atrito Zero
            </h2>
            <p className="text-xs md:text-sm text-brand-text/60">
              Clique nos módulos para ver os tópicos sem pressa, respeitando o ritmo de foco da sua mente.
            </p>
          </div>

          <div className="space-y-4">
            {kitModules.map((mod) => {
              const isExpanded = expandedModule === mod.id;
              return (
                <div 
                  key={mod.id} 
                  className={`border rounded-xl transition-all duration-300 ${
                    isExpanded ? "border-brand-primary bg-brand-bg/30" : "border-brand-muted bg-white"
                  }`}
                >
                  <button
                    onClick={() => toggleModule(mod.id)}
                    className="w-full text-left p-5 flex justify-between items-center gap-4 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="text-[10px] font-mono font-bold uppercase text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded">
                          {mod.duration}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-base md:text-lg text-brand-text">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-brand-text/60">
                        {mod.subtitle}
                      </p>
                    </div>
                    <ChevronDown className={`h-5 w-5 text-brand-text/40 transition-transform duration-300 shrink-0 ${
                      isExpanded ? "rotate-180 text-brand-primary" : ""
                    }`} />
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-2 border-t border-brand-muted space-y-4">
                          <ul className="space-y-2.5">
                            {mod.points.map((pt, index) => (
                              <li key={index} className="flex gap-2.5 text-xs md:text-sm text-brand-text/80 items-start">
                                <span className="text-brand-accent mt-1 shrink-0">✔</span>
                                <FocusReading text={pt} isBionic={isBionic} />
                              </li>
                            ))}
                          </ul>
                          <div className="p-3 bg-brand-primary/5 rounded-lg border-l-4 border-brand-primary text-xs flex gap-2 font-medium">
                            <span>🧠</span>
                            <p><strong>Impacto Cognitivo:</strong> {mod.cognitiveBenefit}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 11. VALUE PROPOSITION CALCULATOR SECTION */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <ValueCalculator isBionic={isBionic} />
        <p className="text-xs text-brand-text/50 text-center max-w-2xl mx-auto mt-4">
          ⚠️ Estimativa ilustrativa baseada nas suas entradas. Não é avaliação profissional.
        </p>
      </section>

      {/* 12. SOCIAL PROOF (TESTIMONIALS) — só aparece com depoimentos reais e autorizados em data.ts */}
      {testimonials.length > 0 && (
      <section className="py-16 bg-slate-50 border-y border-brand-muted">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-widest">DEPOIMENTOS DE ADAPTAÇÃO</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-text">
              Quem Segue Nosso Ritmo Sem Ansiedade
            </h2>
            <p className="text-sm md:text-base text-brand-text/60">
              Relatos de leitores do Sistema Atrito Zero, publicados com autorização.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div 
                key={test.id} 
                className="p-6 rounded-2xl border border-brand-muted bg-brand-bg/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-3 text-brand-accent font-display text-base">
                    {"★".repeat(test.rating)}
                  </div>
                  <span className="inline-block text-[9px] font-mono font-bold text-brand-primary uppercase tracking-wider bg-brand-primary/10 border border-brand-primary/20 px-2 py-0.5 rounded mb-3">
                    {test.tag}
                  </span>
                  <p className="text-xs md:text-sm text-brand-text/80 italic leading-relaxed font-light mb-6">
                    "<FocusReading text={test.text} isBionic={isBionic} />"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-brand-muted">
                  <img 
                    src={test.avatar} 
                    alt={test.name} 
                    className="h-10 w-10 rounded-full object-cover border border-brand-muted"
                  />
                  <div>
                    <h4 className="font-display font-bold text-xs md:text-sm text-brand-text">{test.name}</h4>
                    <p className="text-[10px] text-brand-text/50">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      )}

      {/* 12.5. PARA QUEM NÃO É */}
      <section className="py-16 px-6 bg-white border-y border-brand-muted">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-widest">TRANSPARÊNCIA TOTAL</span>
            <h2 className="font-display text-3xl font-extrabold text-brand-text">
              Não é para você se:
            </h2>
          </div>
          <ul className="space-y-3">
            <li className="flex gap-3 items-start p-4 rounded-xl border border-brand-muted bg-slate-50">
              <span className="text-brand-accent font-bold mt-0.5">✕</span>
              <p className="text-xs md:text-sm text-brand-text/80 leading-relaxed">
                Você quer diagnóstico, tratamento ou acompanhamento clínico — isso é papel de psiquiatra e psicólogo. Nenhum e-book substitui.
              </p>
            </li>
            <li className="flex gap-3 items-start p-4 rounded-xl border border-brand-muted bg-slate-50">
              <span className="text-brand-accent font-bold mt-0.5">✕</span>
              <p className="text-xs md:text-sm text-brand-text/80 leading-relaxed">
                Você quer virar máquina: 3 horas de deep work heroico, sem pausa. Aqui o foco é leve e sustentável, não brutal.
              </p>
            </li>
            <li className="flex gap-3 items-start p-4 rounded-xl border border-brand-muted bg-slate-50">
              <span className="text-brand-accent font-bold mt-0.5">✕</span>
              <p className="text-xs md:text-sm text-brand-text/80 leading-relaxed">
                Você ama calendários rígidos e disciplina por disciplina — o sistema é feito justamente para quem destrava com flexibilidade.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* 13. FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section className="py-16 px-6 md:px-12 max-w-3xl mx-auto">
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-widest">DÚVIDAS FREQUENTES</span>
          <h2 className="font-display text-3xl font-extrabold text-brand-text">
            Perguntas Frequentes 💡
          </h2>
          <p className="text-xs md:text-sm text-brand-text/60">
            Aceleramos sua leitura para você tirar qualquer dúvida sem perder o foco.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((faq) => {
            const isFaqExpanded = expandedFaq === faq.id;
            return (
              <div 
                key={faq.id} 
                className="border border-brand-muted rounded-xl bg-white transition-all overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-4 md:p-5 flex justify-between items-center gap-4 cursor-pointer"
                >
                  <span className="font-display font-bold text-xs md:text-sm text-brand-text">
                    <FocusReading text={faq.question} isBionic={isBionic} />
                  </span>
                  <ChevronDown className={`h-4 w-4 text-brand-text/40 transition-transform duration-300 shrink-0 ${
                    isFaqExpanded ? "rotate-180 text-brand-primary" : ""
                  }`} />
                </button>

                <AnimatePresence>
                  {isFaqExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 md:px-5 pb-5 pt-1 border-t border-brand-muted">
                        <p className="text-xs md:text-sm text-brand-text/70 leading-relaxed font-light">
                          <FocusReading text={faq.answer} isBionic={isBionic} />
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* NEW INTERACTIVE SECTION: CHECKLIST DE PEQUENAS VITÓRIAS */}
      <section className="py-16 px-6 bg-brand-highlight/30 relative overflow-hidden border-t border-brand-muted">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2 mb-4">
            <span className="text-xs font-mono font-bold text-brand-accent uppercase tracking-widest bg-brand-accent/10 border border-brand-accent/25 px-3 py-1 rounded-full">
              REFORÇO DE CONFIANÇA COGNITIVA
            </span>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-brand-text">
              Você Já Está no Caminho Certo
            </h2>
            <p className="text-xs md:text-sm text-brand-text/60 max-w-xl mx-auto">
              Muitas pessoas com TDAH acreditam que são incapazes de ter rotina. Faça o teste abaixo para provar o contrário ao seu cérebro.
            </p>
          </div>
          
          <WinsChecklist isBionic={isBionic} onCtaClick={handleOpenCheckout} />
        </div>
      </section>

      {/* 14. EXCLUSIVE GUARANTEE SEAL */}
      <section className="py-12 bg-brand-muted/30 border-y border-brand-muted text-center">
        <div className="max-w-2xl mx-auto px-6 space-y-4">
          <div className="inline-flex h-12 w-12 rounded-full bg-brand-primary/10 text-brand-primary items-center justify-content-center">
            <Award className="h-6 w-6" />
          </div>
          <h3 className="font-display text-xl md:text-2xl font-bold text-brand-text">
            Garantia Sem Atrito e Sem Risco
          </h3>
          <p className="text-xs md:text-sm text-brand-text/70 leading-relaxed">
            Você tem 7 dias, contados da compra, para ler o Sistema Atrito Zero e decidir. Se não servir para a sua rotina, é só pedir o reembolso pela Cakto ou mandar um e-mail de uma linha. Devolvemos 100% do valor pago, sem precisar explicar o motivo.
          </p>
        </div>
      </section>

      {/* 15. FINAL DECISIVE CALL TO ACTION (HIGHEST CONVERSION POINT) */}
      <section className="py-20 bg-brand-text text-white relative overflow-hidden">
        {/* Dynamic visual subtle circle overlay */}
        {!isHyperfocus && (
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-primary/15 rounded-full blur-3xl -z-10" />
        )}

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-brand-accent uppercase tracking-widest bg-brand-accent/10 border border-brand-accent/20 px-3 py-1 rounded-full">
              ACESSO IMEDIATO
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Recupere Suas Horas de Foco Hoje.
            </h2>
            <p className="text-xs md:text-sm text-white/70 max-w-lg mx-auto font-light">
              Um jeito mais leve de organizar a rotina e tirar os projetos do papel. Garanta o acesso ao Sistema Atrito Zero por R$ 47, com acesso imediato.
            </p>
          </div>

          {/* Value Stack (bloc 9) */}
          <div className="w-full max-w-md mx-auto bg-white/5 border border-white/10 rounded-2xl p-6 text-left space-y-3 shadow-2xl backdrop-blur-md">
            <span className="text-[10px] font-mono font-bold text-brand-accent uppercase tracking-widest block">📦 O QUE VOCÊ RECEBE HOJE</span>
            <div className="space-y-2 text-xs md:text-sm font-sans">
              {[
                ["Módulo 1: O Hack do Hiperfoco Consciente", "R$ 97"],
                ["Módulo 2: O Segundo Cérebro de Atrito Zero", "R$ 97"],
                ["Módulo 3: Planejamento Não Linear", "R$ 67"],
                ["BÔNUS: 6 Áudios de Foco de 5 minutos", "R$ 47"],
                ["BÔNUS: Caderno de Micro-Vitórias", "R$ 27"],
              ].map(([label, price]) => (
                <div key={label} className="flex justify-between items-center gap-3 border-b border-white/5 pb-2">
                  <span className="text-white/80">{label}</span>
                  <span className="text-white/40 line-through font-mono whitespace-nowrap">{price}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-sm md:text-base font-display font-bold pt-1">
              <span className="text-white/90">Valor real: <span className="line-through text-white/40">R$ 335</span></span>
              <span className="text-brand-accent">→ Seu acesso: R$ 47</span>
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed font-sans">
              Se o sistema te poupar apenas 2 horas de foco por mês, o investimento já se pagou.
            </p>
            <p className="text-[11px] text-white/80 leading-relaxed font-sans">
              🛡️ Garantia incondicional de 7 dias — ou seu dinheiro de volta.
            </p>
          </div>

          {/* Pricing Box representation */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 max-w-md mx-auto space-y-4 shadow-2xl backdrop-blur-md">
            <span className="text-[10px] font-mono text-white/50 block uppercase tracking-widest">Acesso Vitalício + Atualizações Gratuitas</span>
            <div className="flex justify-center items-baseline gap-2">
              <span className="text-brand-accent text-4xl md:text-5xl font-display font-extrabold">R$ 47,00</span>
              <span className="text-white/60 text-xs font-mono">pagamento único</span>
            </div>
            
            <p className="text-xs text-white/80 leading-normal font-sans">
              No checkout a Cakto soma R$ 0,99 de taxa. Parcelamento no cartão disponível, com juros.
            </p>

            <button
              onClick={handleOpenCheckout}
              className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white font-display font-bold py-4 px-6 rounded-xl text-base uppercase tracking-wider transition-all duration-300 shadow-md flex items-center justify-content-center gap-2 cursor-pointer"
            >
              <span>🔒 Garantir Acesso Imediato</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <div className="flex justify-center items-center gap-4 pt-2 text-[10px] font-mono text-white/40">
              <span className="flex items-center gap-1">🛡️ Pix, Cartão ou Boleto</span>
              <span>·</span>
              <span className="flex items-center gap-1">🔒 Conexão SSL Segura</span>
            </div>
          </div>

          <p className="text-[10px] text-white/30 font-mono">
            *Produto processado pela plataforma de pagamentos de alta conversão Cakto.
          </p>
        </div>
      </section>

      {/* 16. DETAILED HUMBLE FOOTER (ANTI-TECH-LARPING PROTOCOLS) */}
      <footer className="bg-brand-text text-white/40 border-t border-white/5 py-12 px-6 text-center text-xs md:text-sm font-sans space-y-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <p className="font-mono tracking-wide text-[10px]">
            SISTEMA ATRITO ZERO © 2026 · TODOS OS DIREITOS RESERVADOS
          </p>
          <p className="max-w-2xl mx-auto text-[11px] leading-relaxed opacity-60">
            AVISO IMPORTANTE: Este material é conteúdo educativo e de bem-estar. Não é diagnóstico, tratamento ou prescrição médica, psicológica ou psiquiátrica. Se você suspeita de TDAH, procure um profissional de saúde. Nunca suspenda ou modifique um tratamento por conta de um e-book.
          </p>
          <p className="text-[10px] opacity-40">
            Transações financeiras e custódia de dados garantidas pela <a href="https://cakto.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-white underline">Cakto Tecnologia de Pagamentos</a>.
          </p>
        </div>
      </footer>

      {/* 17. SECURE CHECKOUT SIMULATION OVERLAY */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />

    </div>
  );
}
