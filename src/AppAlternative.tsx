import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Brain, 
  Sparkles, 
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
  Play, 
  Pause, 
  AlertCircle, 
  TrendingUp, 
  Headphones, 
  Info,
  Calendar,
  Layers,
  Heart,
  TrendingDown,
  RotateCcw
} from "lucide-react";

import { benefitItems, kitModules, testimonials, faqItems, quizQuestions } from "./data";
import { buildCheckoutUrl } from "./checkout";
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

export default function AppAlternative() {
  // Page states
  const [isBionic, setIsBionic] = useState<boolean>(false);
  const [isHyperfocus, setIsHyperfocus] = useState<boolean>(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioVolume, setAudioVolume] = useState<number>(0.5);
  const [activeTrackId, setActiveTrackId] = useState<string>("binaural");
  const [imageError, setImageError] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [expandedModule, setExpandedModule] = useState<number | null>(null);

  const audioRef = useRef<HTMLAudioElement>(null);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = audioVolume;
    }
  }, [audioVolume, isAudioPlaying]);

  // Track scroll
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

  const handleOpenCheckout = () => {
    window.fbq?.("track", "InitiateCheckout");
    // Mesma aba: evita bloqueio de pop-up (navegador do Instagram/Facebook).
    // Pequeno atraso para o evento InitiateCheckout sair antes da navegação.
    setTimeout(() => {
      window.location.href = buildCheckoutUrl();
    }, 300);
  };

  // Interactive Struggles Board States
  const [selectedStruggle, setSelectedStruggle] = useState<number | null>(null);
  const AUTOR = { nome: "", bio: "" };
  const struggles = [
    {
      id: 1,
      title: "Paralisia Inicial",
      desc: "Travar na hora de começar uma tarefa entediante e acabar limpando o quarto ou abrindo 30 abas.",
      hack: "Método de Barreiras Inversas: Organize o ambiente no dia anterior para que a ação comece com 1 clique de atrito.",
      color: "border-sky-500/30 text-sky-300 bg-sky-950/20"
    },
    {
      id: 2,
      title: "Cegueira Temporal",
      desc: "Dificuldade extrema com datas distantes. Para você, o tempo é apenas 'Agora' ou 'Não Agora'.",
      hack: "Técnica do Fatiamento de 5 Minutos: Quebre prazos em micro-metas visíveis no seu campo de visão física.",
      color: "border-amber-500/30 text-amber-300 bg-amber-950/20"
    },
    {
      id: 3,
      title: "Esquecimento Crônico",
      desc: "Perder chaves, chatear pessoas ao esquecer datas e compromissos importantes.",
      hack: "Âncoras de Visibilidade: Posicione itens cruciais em locais de contraste visual usando placas de cor neon.",
      color: "border-rose-500/30 text-rose-300 bg-rose-950/20"
    },
    {
      id: 4,
      title: "Ciclo de Esgotamento",
      desc: "Trabalhar 14 horas seguidas no embalo e depois passar 3 dias sem energia.",
      hack: "Regulação Dopaminérgica Ativa: Tire micro-pausas programadas de 5 minutos ANTES que a exaustão chegue.",
      color: "border-emerald-500/30 text-emerald-300 bg-emerald-950/20"
    }
  ];

  // Skeuomorphic Notebook States
  const [notebookTasks, setNotebookTasks] = useState([
    { id: 1, text: "Configurar template de 3 cliques", checked: false },
    { id: 2, text: "Fatiar projeto em 3 blocos", checked: true },
    { id: 3, text: "Ligar ruído marrom de foco", checked: false },
    { id: 4, text: "Micro-pausa de 5 minutos", checked: false }
  ]);

  const toggleNotebookTask = (id: number) => {
    setNotebookTasks(
      notebookTasks.map(t => t.id === id ? { ...t, checked: !t.checked } : t)
    );
  };

  // Dark Quiz States
  const [quizStep, setQuizStep] = useState<number>(0);
  const [quizScores, setQuizScores] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);

  const handleQuizOption = (idx: number, score: number, fbText: string) => {
    setQuizSelectedOption(idx);
    setQuizFeedback(fbText);
  };

  const nextQuizStep = () => {
    if (quizSelectedOption === null) return;
    setQuizScores([...quizScores, quizQuestions[quizStep].options[quizSelectedOption].score]);
    setQuizSelectedOption(null);
    setQuizFeedback(null);
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setQuizStep(0);
    setQuizScores([]);
    setQuizFinished(false);
    setQuizSelectedOption(null);
    setQuizFeedback(null);
  };

  const totalQuizScore = quizScores.reduce((sum, s) => sum + s, 0);
  const maxPossibleScore = quizQuestions.length * 3;
  const overloadPercent = Math.round((totalQuizScore / maxPossibleScore) * 100) || 0;

  // Dark Calculator States
  const [calcHours, setCalcHours] = useState<number>(3);
  const [calcHourlyRate, setCalcHourlyRate] = useState<number>(40);
  const monthlyLeak = calcHours * calcHourlyRate * 22;
  const yearlyLeak = monthlyLeak * 12;

  // Bionic Reading Text Helper
  const renderBionicText = (text: string) => {
    if (!isBionic) return text;
    return text.split(" ").map((word, i) => {
      if (word.length <= 1) return <span key={i} className="mr-1"><strong>{word}</strong></span>;
      const mid = Math.ceil(word.length / 2);
      const boldPart = word.substring(0, mid);
      const restPart = word.substring(mid);
      return (
        <span key={i} className="mr-1">
          <strong className="text-white font-semibold">{boldPart}</strong>
          <span className="text-slate-300/80">{restPart}</span>
        </span>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#070A13] text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-indigo-500/35 selection:text-indigo-200">
      
      {/* 1. NEON FOCUS PROGRESS BAR */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-slate-900 z-9999">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-yellow-400 shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 3. COGNITIVE PANEL DOCK */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-999 bg-[#0B0F19]/80 backdrop-blur-lg border border-slate-800/80 py-2.5 px-4 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.6)] flex items-center gap-4 max-w-[95vw] transition-all hover:border-indigo-500/30">
        {/* Bionic Toggle */}
        <button
          onClick={() => setIsBionic(!isBionic)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all duration-300 ${
            isBionic 
              ? "bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]" 
              : "bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          }`}
          title="Ativar/desativar destaque biônico de leitura"
        >
          <Zap className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Leitura Biônica</span>
          <span className="sm:hidden">Biônico</span>
        </button>

        {/* Hyperfocus Mode */}
        <button
          onClick={() => setIsHyperfocus(!isHyperfocus)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all duration-300 ${
            isHyperfocus 
              ? "bg-yellow-500 text-slate-950 shadow-[0_0_12px_rgba(234,179,8,0.5)] animate-pulse" 
              : "bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          }`}
          title="Modo Hiperfoco: Cores neutras e fontes grandes para leitura focada"
        >
          <Brain className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Modo Hiperfoco</span>
          <span className="sm:hidden">Hiperfoco</span>
        </button>

        <span className="h-5 w-px bg-slate-800" />

        {/* Audio Player Trigger */}
        <button
          onClick={() => setIsAudioPlaying(!isAudioPlaying)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all duration-300 ${
            isAudioPlaying 
              ? "bg-sky-500/10 text-sky-400 border border-sky-500/30" 
              : "bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          }`}
          title="Ruído de Foco"
        >
          {isAudioPlaying ? <Volume2 className="h-3.5 w-3.5 animate-bounce" /> : <VolumeX className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{isAudioPlaying ? "Áudio Ativo" : "Som Foco"}</span>
          <span className="sm:hidden">Áudio</span>
        </button>
      </div>

      {/* AMBIENT AUDIO PANEL */}
      <AnimatePresence>
        {isAudioPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-20 right-6 z-99 bg-[#0B0F19]/95 backdrop-blur-md text-slate-200 p-4 rounded-2xl shadow-2xl max-w-xs border border-slate-800"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <Headphones className="h-4 w-4 text-indigo-400" />
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider block">Estação de Foco</span>
                <span className="text-xs font-bold block truncate">{AUDIO_TRACKS.find(t => t.id === activeTrackId)?.name}</span>
              </div>
              <button 
                onClick={() => setIsAudioPlaying(false)}
                className="text-xs hover:text-yellow-400 text-slate-400 font-mono transition-colors"
              >
                Parar
              </button>
            </div>
            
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
                className="w-full bg-slate-900 border border-slate-800 rounded-lg text-xs p-2 text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {AUDIO_TRACKS.map(t => (
                  <option key={t.id} value={t.id} className="bg-[#0B0F19] text-slate-200">
                    {t.name}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2">
                <VolumeX className="h-3 w-3 text-slate-500" />
                <input 
                  type="range" 
                  min="0" max="1" step="0.01" 
                  value={audioVolume}
                  onChange={(e) => setAudioVolume(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <Volume2 className="h-3 w-3 text-slate-500" />
              </div>
            </div>
            <p className="text-[9px] text-slate-400 mt-2 font-mono leading-relaxed">
              *{AUDIO_TRACKS.find(t => t.id === activeTrackId)?.desc}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. IMMERSIVE HEADER */}
      <header className="py-6 px-6 md:px-12 max-w-7xl mx-auto flex justify-between items-center bg-transparent relative z-10">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-extrabold text-lg shadow-[0_0_15px_rgba(99,102,241,0.4)]">
            SA
          </div>
          <span className="font-bold text-lg tracking-tight text-white font-mono">Sistema Atrito Zero</span>
        </div>
        
        <button
          onClick={handleOpenCheckout}
          className="text-xs font-mono font-bold tracking-wider uppercase text-yellow-400 hover:text-yellow-300 transition-all border-b border-yellow-400/30 hover:border-yellow-400 py-1"
        >
          Desbloquear E-book ⚡
        </button>
      </header>

      {/* 5. HERO SECTION — IMMERSIVE DARK NEON */}
      <section className="pt-8 pb-20 px-6 md:px-12 max-w-7xl mx-auto relative">
        {/* Glow ambient background circles */}
        {!isHyperfocus && (
          <>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] -z-10 animate-pulse" />
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-sky-500/10 rounded-full blur-[100px] -z-10" />
          </>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono font-bold text-indigo-300 tracking-wide shadow-sm">
              <Brain className="h-3.5 w-3.5 text-indigo-400" />
              <span>SISTEMA ATRITO ZERO · FOCO ATIVO · ATRITO ZERO</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-white">
              Sistema
              <span className="block font-handwritten text-yellow-400 text-5xl md:text-7xl mt-1 select-none transform rotate-[-2deg] origin-left">
                Atrito Zero
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl font-bold text-slate-200 mt-2 leading-relaxed">
              O sistema de produtividade desenhado PARA o seu cérebro — não contra ele.
            </h2>

            <p className="text-base md:text-lg text-slate-300/90 leading-relaxed font-light max-w-2xl">
              {renderBionicText("Pare de se culpar por não conseguir usar agendas tradicionais rígidas. O Sistema Atrito Zero foi desenhado do zero para mentes aceleradas — com ou sem laudo de TDAH — que precisam de atrito zero, recompensas rápidas de dopamina e flexibilidade absoluta.")}
            </p>

            {/* Micro checks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0" />
                <span className="text-sm font-medium text-slate-300">Capítulos curtos com leitura biônica</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0" />
                <span className="text-sm font-medium text-slate-300">Modelos Prontos do Notion/Excel</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0" />
                <span className="text-sm font-medium text-slate-300">Guias de Áudio Rápidos Inclusos</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0" />
                <span className="text-sm font-medium text-slate-300">Reembolso em até 7 dias</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleOpenCheckout}
                className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-extrabold py-4 px-8 rounded-xl text-base uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Garantir Meu Kit por R$ 47</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              
              <a
                href="#diagnostico-escuro"
                className="flex-1 bg-slate-900/60 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold py-4 px-8 rounded-xl text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 text-center"
              >
                <span>Fazer Teste de Sobrecarga</span>
              </a>
            </div>

            {/* Guarantee and Cakto badge */}
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Compra segura garantida e intermediada pela Cakto</span>
            </div>
          </div>

          {/* Hero Right — 3D Glowing Card & Sticky Notes */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Ambient neural grid glow behind cover */}
            {!isHyperfocus && (
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 via-sky-500/10 to-transparent rounded-3xl blur-2xl -z-10 animate-calm-pulse" />
            )}

            <div className="relative group max-w-sm w-full">
              {/* Cover card wrapper with subtle scale hover */}
              <div className="bg-[#0B0F19]/60 backdrop-blur-md border border-slate-800/80 p-4 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:border-indigo-500/40 transition-all duration-500">
                {!imageError ? (
                  <img
                    src={coverImage}
                    alt="Capa do Sistema Atrito Zero"
                    onError={() => setImageError(true)}
                    className="w-full h-auto rounded-2xl object-cover border border-slate-800"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full aspect-[3/4] bg-gradient-to-br from-indigo-950 to-slate-950 text-white rounded-2xl flex flex-col justify-between p-8 text-left border border-indigo-500/30">
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono tracking-widest text-yellow-400 uppercase font-bold bg-yellow-500/10 px-2 py-0.5 rounded-full border border-yellow-500/20">MANUAL PRÁTICO</span>
                      <h3 className="font-extrabold text-3xl leading-tight">SISTEMA ATRITO ZERO</h3>
                      <p className="text-xs text-slate-400">Produtividade neuro-compatível para mentes aceleradas</p>
                    </div>
                    <div className="border-t border-slate-800 pt-4 flex justify-between items-center">
                      <div>
                        <p className="text-[9px] font-mono uppercase text-slate-500">Foco Ativo</p>
                        <p className="text-xs font-semibold text-slate-300">Atrito Zero</p>
                      </div>
                      <div className="h-8 w-8 rounded-full bg-indigo-500/20 flex items-center justify-center font-bold text-sm text-indigo-300">SA</div>
                    </div>
                  </div>
                )}

                {/* Cover Footnotes */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <BookOpen className="h-4 w-4 text-indigo-400" />
                    <span>eBook Completo + 3 Bônus</span>
                  </div>
                  <span className="text-yellow-400 font-mono text-[9px] tracking-wider px-2 py-0.5 rounded bg-yellow-500/10 border border-yellow-500/20 uppercase font-bold">
                    PDF + Notion + Áudios
                  </span>
                </div>
              </div>

              {/* Floating Stickies (Absolute positioned only on md and up screens to avoid overlay clutter) */}
              <div className="hidden md:block absolute -top-8 -right-12 w-40 bg-[#0c1c2e] border border-sky-500/20 p-3.5 rounded-xl rotate-6 shadow-lg backdrop-blur-md">
                <span className="font-handwritten text-sky-300 text-sm leading-tight block">
                  Uma coisa de cada vez. Você consegue! ♡
                </span>
              </div>

              <div className="hidden md:block absolute -bottom-6 -left-12 w-44 bg-[#292211] border border-yellow-500/20 p-3.5 rounded-xl -rotate-3 shadow-lg backdrop-blur-md">
                <span className="font-handwritten text-yellow-300 text-sm leading-tight block">
                  Progresso não é perfeição. É constância. ♡
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. WARNING BANNER: SYSTEM FAILURE */}
      <section className="py-14 bg-slate-950/80 border-y border-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-rose-500/5 -z-10" />
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <div className="inline-flex h-10 w-10 rounded-full bg-rose-500/10 text-rose-400 items-center justify-center border border-rose-500/20">
            <AlertCircle className="h-5 w-5" />
          </div>
          <h2 className="text-xl md:text-3xl font-bold text-slate-100">
            A culpa não é da sua força de vontade. É do método tradicional.
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            {renderBionicText("Agendas rígidas foram feitas por pessoas neurotípicas para pessoas neurotípicas. Exigir que um cérebro TDAH funcione de forma linear e previsível gera ansiedade instantânea, levando a um ciclo constante de procrastinação e culpa. O segredo é atuar a favor da química do seu cérebro, não contra ela.")}
          </p>
        </div>
      </section>

      {/* 7. NEW INTERACTIVE BOARD: THE STRUGGLES MAP */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto relative">
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest block">MAPA DE INTERAÇÃO COGNITIVA</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Onde seu foco está escapando?
          </h2>
          <p className="text-sm md:text-slate-400 max-w-xl mx-auto text-slate-400">
            Clique em cada uma das dificuldades abaixo para ver na mesma hora a estratégia de resgate que desenhamos para você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {struggles.map((st) => {
            const isSelected = selectedStruggle === st.id;
            return (
              <button
                key={st.id}
                onClick={() => setSelectedStruggle(isSelected ? null : st.id)}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between min-h-[200px] ${
                  isSelected 
                    ? `${st.color} ring-2 ring-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.2)]` 
                    : "border-slate-800 bg-[#0B0F19]/40 hover:border-slate-700/80 hover:bg-[#0B0F19]/60"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase">0{st.id}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border border-slate-700 text-slate-400`}>
                      {isSelected ? "Hack Ativo" : "Ver Solução"}
                    </span>
                  </div>
                  <h4 className="font-bold text-lg text-white mb-2">{st.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
                </div>

                {/* Glowing check indicator */}
                {isSelected && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-4 pt-3 border-t border-slate-800 text-xs flex gap-2 items-start bg-black/20 p-2.5 rounded-lg"
                  >
                    <Sparkles className="h-4 w-4 text-yellow-400 shrink-0 mt-0.5" />
                    <p className="font-handwritten text-yellow-300 text-sm leading-snug">
                      {st.hack}
                    </p>
                  </motion.div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 8. SKEUOMORPHIC INTERACTIVE NOTEBOOK: CADERNO DE ROTINA */}
      <section className="py-20 bg-slate-950/40 border-y border-slate-900 relative">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-xs font-mono font-bold text-yellow-400 uppercase tracking-wider">
              <Layers className="h-3.5 w-3.5" />
              <span>Demonstração Prática</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Rotina Flexível de Atrito Zero
            </h2>
            <p className="text-sm md:text-base text-slate-400 leading-relaxed font-light">
              {renderBionicText("Pessoas com TDAH odeiam rotinas rígidas porque elas geram monotonia. O TDAH precisa de novidade e controle sobre o ritmo. Nosso Caderno de Produtividade ensina você a selecionar 3 prioridades e modular as tarefas baseando-se nas 'Gavetas de Energia'.")}
            </p>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex gap-2.5 items-start">
                <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <p><strong>Atrito Mínimo:</strong> Se demorar mais de 3 cliques para anotar, você vai esquecer ou desistir. Nosso sistema é simplificado ao extremo.</p>
              </div>
              <div className="flex gap-2.5 items-start">
                <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <p><strong>Micro-vitórias diárias:</strong> Riscar itens simples treina o cérebro a liberar dopamina natural para as tarefas seguintes.</p>
              </div>
            </div>
          </div>

          {/* Interactive CSS Notebook */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-sm bg-[#FAF8F2] text-slate-800 p-6 md:p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] border-l-[16px] border-amber-600 relative overflow-hidden">
              
              {/* Spiral rings layout */}
              <div className="absolute top-0 left-[-4px] bottom-0 flex flex-col justify-around py-4 w-2">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="h-3 w-5 bg-slate-400/70 rounded-full border border-slate-500 -ml-2" />
                ))}
              </div>

              {/* Notebook Header */}
              <div className="border-b-2 border-slate-200 pb-3 mb-4 flex justify-between items-center">
                <span className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  Hoje: Foco Flexível
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Handwriting Title */}
              <h4 className="font-handwritten text-2xl font-bold text-slate-800 mb-4 rotate-[-1deg]">
                Minhas 3 Prioridades do Dia:
              </h4>

              {/* Checklist items */}
              <div className="space-y-3.5 mb-6">
                {notebookTasks.map(t => (
                  <button
                    key={t.id}
                    onClick={() => toggleNotebookTask(t.id)}
                    className="w-full text-left flex items-start gap-3 group cursor-pointer"
                  >
                    <div className={`h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      t.checked 
                        ? "border-amber-600 bg-amber-600 text-white" 
                        : "border-slate-400 group-hover:border-amber-600"
                    }`}>
                      {t.checked && <span className="text-xs font-bold font-handwritten">✓</span>}
                    </div>
                    <span className={`font-handwritten text-lg leading-tight transition-all duration-200 ${
                      t.checked ? "line-through text-slate-400 opacity-60" : "text-slate-800"
                    }`}>
                      {t.text}
                    </span>
                  </button>
                ))}
              </div>

              {/* Notebook quote footer */}
              <div className="border-t border-slate-200 pt-4 text-center">
                <p className="font-handwritten text-amber-700 text-lg">
                  "Pequenos passos, grandes mudanças... ♡"
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 9. CABINE DE FOCO AUDITIVO: AUDIO DECK CONSOLE */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto relative">
        <div className="max-w-4xl mx-auto bg-[#0B0F19]/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Console Text */}
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider border border-sky-500/20">
                <Headphones className="h-3.5 w-3.5 animate-pulse" />
                <span>Modulador Acústico</span>
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white">
                Cabine de Foco 🎧
              </h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
                {renderBionicText("O cérebro TDAH sofre com 'ruído residual' (diálogo interno constante). Sons como Ruído Marrom ou Ondas Binaurais de 40Hz ajudam a preencher esse canal residual, induzindo o estado de fluxo mais rápido. Teste as faixas abaixo diretamente do seu navegador.")}
              </p>

              {/* Small audio track instructions */}
              <div className="space-y-2 text-xs text-slate-300 pt-1">
                <div className="flex gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1.5" />
                  <span>Use fones de ouvido para as frequências binaurais (Alfa e Gama).</span>
                </div>
                <div className="flex gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1.5" />
                  <span>Ajuste o volume para um nível sutil, apenas como som ambiente.</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 font-mono leading-relaxed">
                ⚠️ Recurso de relaxamento e ambiente. A pesquisa científica sobre binaurais ainda é preliminar — use como comodidade, não como terapia.
              </p>
            </div>

            {/* Right Deck Controller */}
            <div className="lg:col-span-6 bg-slate-950/80 rounded-2xl p-5 md:p-6 border border-slate-800 relative">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Player de Foco</span>
                <span className="flex items-center gap-1 text-[10px] font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded">
                  Status: {isAudioPlaying ? "Transmitindo" : "Pausado"}
                </span>
              </div>

              {/* Main Play/Pause circular button */}
              <div className="flex justify-center my-6">
                <button
                  onClick={() => setIsAudioPlaying(!isAudioPlaying)}
                  className={`h-20 w-20 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    isAudioPlaying
                      ? "bg-indigo-600 text-white shadow-[0_0_30px_rgba(99,102,241,0.5)] border-2 border-indigo-400"
                      : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
                  }`}
                >
                  {isAudioPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 translate-x-0.5" />}
                </button>
              </div>

              {/* Selector and volume */}
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-mono text-slate-400 block mb-1.5 uppercase">Faixa de Foco Ativa</label>
                  <select
                    value={activeTrackId}
                    onChange={(e) => setActiveTrackId(e.target.value)}
                    className="w-full bg-[#0B0F19] border border-slate-800 rounded-lg text-sm p-3 text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    {AUDIO_TRACKS.map(t => (
                      <option key={t.id} value={t.id} className="bg-slate-950">
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1.5">
                    <span>Intensidade de Ruído</span>
                    <span>{Math.round(audioVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0" max="1" step="0.01"
                    value={audioVolume}
                    onChange={(e) => setAudioVolume(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>
              </div>

              {/* Animated waveform visualizer (simple mock via Framer Motion) */}
              {isAudioPlaying && (
                <div className="flex justify-center items-end gap-1 h-6 mt-6">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 bg-indigo-500 rounded-t"
                      animate={{ height: [4, 24, 4] }}
                      transition={{
                        duration: 0.6 + i * 0.05,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 10. DIAGNOSTIC SECTION — SCI-FI DARK STYLE */}
      <section id="diagnostico-escuro" className="py-20 px-6 md:px-12 max-w-7xl mx-auto relative">
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-mono font-bold text-yellow-400 uppercase tracking-widest block">AUTOAVALIAÇÃO COGNITIVA</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Teste de Sobrecarga Dopaminérgica 🧠
          </h2>
          <p className="text-sm md:text-slate-400 max-w-xl mx-auto text-slate-400">
            Saiba em qual perfil seu cérebro se enquadra sob pressão. Responda em 30 segundos.
          </p>
          <p className="text-[10px] text-slate-500 font-mono">⚠️ Quiz de autoconhecimento. Não é instrumento diagnóstico.</p>
        </div>

        <div className="bg-[#0B0F19]/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 max-w-2xl mx-auto shadow-xl">
          {!quizFinished ? (
            <div>
              {/* Quiz progress */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase font-semibold">
                  PASSO {quizStep + 1} DE {quizQuestions.length}
                </span>
                <div className="h-1.5 w-32 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-300"
                    style={{ width: `${((quizStep + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <h3 className="text-lg md:text-xl font-bold text-slate-100 mb-6">
                {renderBionicText(quizQuestions[quizStep].question)}
              </h3>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {quizQuestions[quizStep].options.map((opt, idx) => {
                  const isSelected = quizSelectedOption === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuizOption(idx, opt.score, opt.feedback)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 text-sm md:text-base cursor-pointer ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-500/10 text-white font-medium shadow-[0_0_12px_rgba(99,102,241,0.15)]"
                          : "border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/50 text-slate-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-mono font-bold ${
                          isSelected ? "border-indigo-400 bg-indigo-500 text-white" : "border-slate-700 text-slate-500"
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{renderBionicText(opt.text)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Scientific Feedback Box */}
              {quizFeedback && (
                <div className="mb-6 p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/20 flex gap-3 animate-fade-in">
                  <Brain className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                      Por que isso acontece
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {renderBionicText(quizFeedback)}
                    </p>
                  </div>
                </div>
              )}

              {/* Next step button */}
              <button
                disabled={quizSelectedOption === null}
                onClick={nextQuizStep}
                className={`w-full py-4 px-6 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-200 ${
                  quizSelectedOption !== null
                    ? "bg-indigo-600 text-white shadow-md hover:bg-indigo-500 cursor-pointer"
                    : "bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-800"
                }`}
              >
                {quizStep < quizQuestions.length - 1 ? "Próxima Pergunta" : "Gerar Meu Resultado"}
              </button>
            </div>
          ) : (
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-indigo-500/10 text-indigo-400 mb-2 border border-indigo-500/20">
                <Sparkles className="h-6 w-6 animate-pulse" />
              </div>
              
              <h3 className="text-2xl font-bold text-white">Análise Concluída com Sucesso!</h3>

              <div className="p-5 md:p-6 bg-slate-950/60 rounded-2xl border border-slate-800 max-w-sm mx-auto">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Índice de Sobrecarga Mental
                </span>
                <div className="text-4xl md:text-5xl font-mono font-extrabold text-indigo-400 mb-3">
                  {overloadPercent}%
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden mb-2">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full"
                    style={{ width: `${overloadPercent}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 leading-normal">
                  *Este nível indica dispersão recorrente por busca química inconsciente de dopamina.
                </p>
              </div>

              {/* Result profile description */}
              <div className="text-left bg-slate-950/40 border border-slate-800 rounded-xl p-5">
                <span className="text-xs font-mono font-bold text-indigo-400 block mb-1 uppercase tracking-wider">
                  Perfil de Adaptação Recomendado
                </span>
                <h4 className="font-bold text-base text-white mb-2">
                  {overloadPercent >= 80 ? "Perfil Tempestade Dopaminérgica 🌪️" : overloadPercent >= 55 ? "Perfil Paralisia por Sobrecarga ⏳" : "Perfil Organizador Intuitivo 🧘‍♂️"}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {overloadPercent >= 80 
                    ? "Seu cérebro busca ativamente estímulos. Você alterna entre picos intensos de hiperfoco e longos períodos de letargia cognitiva." 
                    : overloadPercent >= 55 
                    ? "Você procrastina de forma protetora quando as listas de tarefas parecem longas demais, paralisando antes mesmo de iniciar."
                    : "Você consegue manter rotinas básicas, mas consome um esforço de força de vontade exagerado para lembrar de compromissos."}
                </p>
                <div className="p-3 bg-indigo-500/5 rounded-lg border-l-4 border-indigo-500 flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-200 font-medium">
                    <strong>Sugestão Prática:</strong> {overloadPercent >= 80 ? "Use o Módulo 3 (Planejamento não-linear) para adequar suas rotinas aos seus picos de energia diários." : overloadPercent >= 55 ? "Inicie com o Módulo 1 (Hack de hiperfoco em 3 minutos) para quebrar a inércia do tédio inicial." : "Aproveite o Módulo 2 (Segundo cérebro de atrito zero) para externalizar sua memória de curto prazo."}
                  </p>
                </div>
              </div>

              {/* Action and Restart */}
              <div className="space-y-4 pt-2">
                <button
                  onClick={handleOpenCheckout}
                  className="w-full bg-yellow-500 text-slate-950 py-4 px-8 rounded-xl font-bold text-base uppercase tracking-wider shadow-lg hover:bg-yellow-400 transition-all cursor-pointer"
                >
                  Aplicar Perfil & Adquirir Kit com Desconto
                </button>
                <button
                  onClick={restartQuiz}
                  className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-300 transition-colors py-1 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Refazer teste de sobrecarga
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 11. VALUE PROPOSITION: COST CALCULATOR */}
      <section className="py-20 bg-slate-950/40 border-y border-slate-900 relative">
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest block">CUSTO DE OPORTUNIDADE</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Calculadora do Custo da Desatenção
          </h2>
          <p className="text-sm md:text-slate-400 max-w-xl mx-auto text-slate-400">
            Arraste as barras para mensurar o impacto financeiro da procrastinação involuntária no seu bolso.
          </p>
          <p className="text-[10px] text-slate-500 font-mono">⚠️ Estimativa ilustrativa baseada nas suas entradas. Não é avaliação profissional.</p>
        </div>

        <div className="bg-[#0B0F19]/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 max-w-2xl mx-auto shadow-xl">
          <div className="space-y-6 mb-8">
            {/* Slider 1 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs md:text-sm text-slate-300">Tempo perdido com distrações por dia:</span>
                <span className="text-base font-bold font-mono text-indigo-400">{calcHours} {calcHours === 1 ? "hora" : "horas"}</span>
              </div>
              <input
                type="range" min="1" max="8" step="1"
                value={calcHours}
                onChange={(e) => setCalcHours(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>1h (Mínimo)</span>
                <span>4h (Média TDAH)</span>
                <span>8h (Bloqueio Total)</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs md:text-sm text-slate-300">Valor aproximado da sua hora trabalhada:</span>
                <span className="text-base font-bold font-mono text-indigo-400">R$ {calcHourlyRate},00/h</span>
              </div>
              <input
                type="range" min="15" max="180" step="5"
                value={calcHourlyRate}
                onChange={(e) => setCalcHourlyRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>R$ 15/h</span>
                <span>R$ 80/h</span>
                <span>R$ 180/h+</span>
              </div>
            </div>
          </div>

          {/* Monthly / Yearly Leak Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block mb-1">Vazamento Mensal</span>
              <span className="text-2xl font-extrabold text-yellow-500 font-mono">
                R$ {monthlyLeak.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </span>
              <p className="text-[10px] text-slate-400 mt-1">
                Capital drenado mensalmente por paralisia inicial e falta de foco direcionado.
              </p>
            </div>
            
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block mb-1">Impacto Financeiro Anual</span>
              <span className="text-2xl font-extrabold text-yellow-500/80 font-mono">
                R$ {yearlyLeak.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </span>
              <p className="text-[10px] text-slate-400 mt-1">
                O custo acumulado de postergar a implementação de rotinas flexíveis adequadas.
              </p>
            </div>
          </div>

          <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-4 flex gap-3">
            <Sparkles className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              O e-book custa apenas **R$ 47,00**. Se as técnicas ensinadas te pouparem apenas **{Math.ceil(47 / calcHourlyRate)} horas** de foco em um mês inteiro, você já terá coberto 100% do investimento.
            </p>
          </div>
        </div>
      </section>

      {/* 12. METHOD DETAILS: ACCORDION */}
      <section className="py-20 px-6 md:px-12 max-w-3xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest block">CRONOGRAMA DE ENTREGA</span>
          <h2 className="text-3xl font-extrabold text-white">Por Dentro do Sistema Atrito Zero</h2>
          <p className="text-xs md:text-sm text-slate-400">
            Clique nos módulos abaixo para descobrir o conteúdo planejado, respeitando o ritmo do seu cérebro.
          </p>
        </div>

        <div className="space-y-4">
          {kitModules.map((mod) => {
            const isExpanded = expandedModule === mod.id;
            return (
              <div 
                key={mod.id} 
                className={`border rounded-xl transition-all duration-300 ${
                  isExpanded ? "border-indigo-500/50 bg-indigo-950/10" : "border-slate-800 bg-[#0B0F19]/20"
                }`}
              >
                <button
                  onClick={() => setExpandedModule(isExpanded ? null : mod.id)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded block w-fit mb-1.5">
                      {mod.duration}
                    </span>
                    <h3 className="font-bold text-base md:text-lg text-white">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {mod.subtitle}
                    </p>
                  </div>
                  <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform duration-300 shrink-0 ${
                    isExpanded ? "rotate-180 text-indigo-400" : ""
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
                      <div className="px-5 pb-5 pt-2 border-t border-slate-800/80 space-y-4">
                        <ul className="space-y-2.5">
                          {mod.points.map((pt, index) => (
                            <li key={index} className="flex gap-2.5 text-xs md:text-sm text-slate-300 items-start">
                              <span className="text-indigo-400 mt-1 shrink-0">✔</span>
                              <span>{renderBionicText(pt)}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="p-3 bg-indigo-500/5 rounded-lg border-l-4 border-indigo-500 text-xs flex gap-2 font-medium">
                          <span>🧠</span>
                          <p className="text-slate-300"><strong>Benefício Cognitivo:</strong> {mod.cognitiveBenefit}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 13. VALUE STACK — O QUE VOCÊ RECEBE HOJE */}
      <section className="py-20 px-6 md:px-12 max-w-3xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-mono font-bold text-yellow-400 uppercase tracking-widest block">📦 O QUE VOCÊ RECEBE HOJE</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Tudo isso por menos que uma pizza
          </h2>
          <p className="text-xs md:text-sm text-slate-400">
            Sem assinatura, sem mensalidade: um único pagamento e acesso vitalício.
          </p>
        </div>

        <div className="space-y-3">
          {[
            { label: "Módulo 1: Hack do Hiperfoco Consciente + template", price: "R$ 97" },
            { label: "Módulo 2: Segundo Cérebro de Atrito Zero + planner", price: "R$ 97" },
            { label: "Módulo 3: Planejamento Não Linear", price: "R$ 67" },
            { label: "BÔNUS: Guia de Áudio de Resgate de Foco (6 áudios de 5 min)", price: "R$ 47" },
            { label: "Caderno de Produtividade 3 Prioridades", price: "R$ 27" }
          ].map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-center gap-4 border border-slate-800 bg-[#0B0F19]/40 rounded-xl p-4"
            >
              <div className="flex gap-2.5 items-start">
                <span className="text-indigo-400 mt-0.5 shrink-0">✔</span>
                <span className="text-xs md:text-sm text-slate-300">{renderBionicText(item.label)}</span>
              </div>
              <span className="text-xs md:text-sm font-mono text-slate-400 shrink-0">{item.price}</span>
            </div>
          ))}

          <div className="border border-yellow-500/30 bg-yellow-500/5 rounded-xl p-5 text-center space-y-2">
            <p className="text-sm md:text-base font-mono text-slate-300">
              Valor real: <span className="text-slate-500 line-through">R$ 335</span> → Seu acesso:{" "}
              <span className="text-yellow-400 text-2xl md:text-3xl font-extrabold">R$ 47</span>
            </p>
            <p className="text-xs text-slate-400">
              Se o sistema te poupar apenas 2 horas de foco por mês, o investimento já se pagou.
            </p>
          </div>

          <button
            onClick={handleOpenCheckout}
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-extrabold py-4 px-8 rounded-xl text-base uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(234,179,8,0.3)] flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Quero Meu Acesso Imediato</span>
            <ArrowRight className="h-5 w-5" />
          </button>

          <div className="flex justify-center items-center gap-2 text-xs font-mono text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>🛡️ Garantia incondicional de 7 dias — ou seu dinheiro de volta.</span>
          </div>
        </div>
      </section>

      {/* 14. PARA QUEM NÃO É */}
      <section className="pb-20 px-6 md:px-12 max-w-3xl mx-auto">
        <div className="border border-rose-500/20 bg-rose-500/5 rounded-2xl p-6 md:p-8 space-y-4">
          <h3 className="text-lg md:text-xl font-bold text-white">
            Não é para você se:
          </h3>
          <ul className="space-y-3">
            <li className="flex gap-2.5 text-xs md:text-sm text-slate-400 items-start">
              <span className="text-rose-400 mt-0.5 shrink-0">✕</span>
              <span>Você quer diagnóstico, tratamento ou acompanhamento clínico — isso é papel de psiquiatra e psicólogo. Nenhum e-book substitui.</span>
            </li>
            <li className="flex gap-2.5 text-xs md:text-sm text-slate-400 items-start">
              <span className="text-rose-400 mt-0.5 shrink-0">✕</span>
              <span>Você quer virar máquina: 3 horas de deep work heroico, sem pausa. Aqui o foco é leve e sustentável, não brutal.</span>
            </li>
            <li className="flex gap-2.5 text-xs md:text-sm text-slate-400 items-start">
              <span className="text-rose-400 mt-0.5 shrink-0">✕</span>
              <span>Você ama calendários rígidos e disciplina por disciplina — o sistema é feito justamente para quem destrava com flexibilidade.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 15. AUTOR — só aparece com nome e bio preenchidos */}
      {AUTOR.nome && (
        <section className="py-20 px-6 md:px-12 max-w-3xl mx-auto">
          <div className="border border-slate-800 bg-[#0B0F19]/40 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-start">
            <div className="h-16 w-16 rounded-full bg-indigo-500/20 flex items-center justify-center font-extrabold text-lg text-indigo-300 shrink-0">
              SA
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-lg text-white">{AUTOR.nome}</h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
                {renderBionicText(AUTOR.bio)}
              </p>
              <p className="text-[10px] text-slate-500 font-mono leading-relaxed">
                (Não sou médico nem psicólogo: este é um sistema de organização, não de tratamento.)
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 16. SOCIAL PROOF (TESTIMONIALS) — só aparece com depoimentos reais e autorizados em data.ts */}
      {testimonials.length > 0 && (
      <section className="py-20 bg-slate-950/40 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest block">DEPOIMENTOS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Histórias de Organização Neuro-Compatível
            </h2>
            <p className="text-sm md:text-slate-400 text-slate-400">
              Veja depoimentos de quem encontrou harmonia e foco ativo através do Sistema Atrito Zero.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div 
                key={test.id} 
                className="p-6 rounded-2xl border border-slate-800 bg-[#0B0F19]/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-0.5 mb-3 text-yellow-400 text-base">
                    {"★".repeat(test.rating)}
                  </div>
                  <span className="inline-block text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded mb-3">
                    {test.tag}
                  </span>
                  <p className="text-xs md:text-sm text-slate-300 italic leading-relaxed font-light mb-6">
                    "{renderBionicText(test.text)}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-800/80">
                  <img 
                    src={test.avatar} 
                    alt={test.name} 
                    className="h-10 w-10 rounded-full object-cover border border-slate-700"
                  />
                  <div>
                    <h4 className="font-bold text-xs md:text-sm text-white">{test.name}</h4>
                    <p className="text-[10px] text-slate-500">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 14. FAQ */}
      <section className="py-20 px-6 md:px-12 max-w-3xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest block">DÚVIDAS FREQUENTES</span>
          <h2 className="text-3xl font-extrabold text-white">Perguntas Frequentes 💡</h2>
          <p className="text-xs md:text-sm text-slate-400">
            Respostas rápidas para te ajudar a decidir sem perder a concentração.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((faq) => (
            <div
              key={faq.id}
              className="border border-slate-800 rounded-xl bg-[#0B0F19]/20 overflow-hidden"
            >
              <div className="p-4 md:p-5">
                <h3 className="font-bold text-xs md:text-sm text-white mb-2">
                  {renderBionicText(faq.question)}
                </h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
                  {renderBionicText(faq.answer)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 15. DECISIVE CALL TO ACTION (HIGHEST CONVERSION POINT) */}
      <section className="py-24 bg-slate-950 border-t border-slate-900 text-center relative overflow-hidden">
        {/* Neon blue circle glow */}
        {!isHyperfocus && (
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[150px] -z-10" />
        )}

        <div className="max-w-4xl mx-auto px-6 space-y-8 relative">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-yellow-400 uppercase tracking-widest bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 rounded-full">
              ACESSO IMEDIATO
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Recupere Suas Horas de Foco Hoje.
            </h2>
            <p className="text-xs md:text-sm text-slate-400 max-w-lg mx-auto font-light leading-relaxed">
              Um jeito mais leve de organizar a rotina e tirar os projetos do papel. Garanta o acesso ao Sistema Atrito Zero por R$ 47, com acesso imediato.
            </p>
          </div>

          {/* Cost box */}
          <div className="bg-[#0B0F19]/60 border border-slate-800 rounded-3xl p-6 md:p-8 max-w-md mx-auto space-y-4 shadow-2xl backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-indigo-500 to-sky-400" />
            <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-widest">
              Acesso Vitalício + Atualizações Gratuitas
            </span>
            <div className="flex justify-center items-baseline gap-2">
              <span className="text-yellow-400 text-4xl md:text-5xl font-extrabold font-mono shadow-sm">
                R$ 47,00
              </span>
              <span className="text-slate-400 text-xs font-mono">pagamento único</span>
            </div>
            
            <p className="text-xs text-slate-300 leading-normal">
              No checkout a Cakto soma R$ 0,99 de taxa. Parcelamento no cartão disponível, com juros.
            </p>

            <button
              onClick={handleOpenCheckout}
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-extrabold py-4 px-6 rounded-xl text-base uppercase tracking-wider transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>🔒 Garantir Acesso Imediato</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <div className="flex justify-center items-center gap-4 pt-2 text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1">🛡️ Pix, Cartão ou Boleto</span>
              <span>·</span>
              <span className="flex items-center gap-1">🔒 Conexão SSL Criptografada</span>
            </div>

            <div className="flex justify-center items-center gap-2 text-xs font-mono text-emerald-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>🛡️ Garantia incondicional de 7 dias — ou seu dinheiro de volta.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 16. DEEP EMOTIONAL BINDING / CLOSING FOOTER */}
      <section className="py-16 bg-[#04060B] text-center border-t border-slate-900/60">
        <div className="max-w-xl mx-auto px-6 space-y-4">
          <div className="inline-flex h-12 w-12 rounded-full bg-indigo-500/10 text-indigo-400 items-center justify-center border border-indigo-500/20 shadow-sm animate-pulse">
            <Heart className="h-6 w-6 text-indigo-400 fill-indigo-500/20" />
          </div>
          <h3 className="font-handwritten text-yellow-400 text-3xl md:text-4xl select-none rotate-[-1deg]">
            Seu cérebro funciona diferente – e isso é OK.
          </h3>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-light">
            Não tente se encaixar em modelos mecânicos que travam sua mente. Descubra sua própria forma de foco sem ansiedade ou culpa.
          </p>
        </div>
      </section>

      {/* 17. DETAILED HUMBLE FOOTER */}
      <footer className="bg-slate-950 text-slate-600 border-t border-slate-900 py-12 px-6 text-center text-xs space-y-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <p className="font-mono tracking-wide text-[10px] text-slate-500">
            SISTEMA ATRITO ZERO © 2026 · TODOS OS DIREITOS RESERVADOS
          </p>
          <p className="max-w-2xl mx-auto text-[11px] leading-relaxed opacity-60">
            AVISO IMPORTANTE: Este material é conteúdo educativo e de bem-estar. Não é diagnóstico, tratamento ou prescrição médica, psicológica ou psiquiátrica. Se você suspeita de TDAH, procure um profissional de saúde. Nunca suspenda ou modifique um tratamento por conta de um e-book.
          </p>
          <p className="max-w-2xl mx-auto text-[11px] leading-relaxed opacity-60">
            Este site não tem vínculo com o Instituto TDAH Descomplicado.
          </p>
          <p className="text-[10px] opacity-40">
            Transações financeiras e custódia de dados garantidas pela <a href="https://cakto.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 underline">Cakto Tecnologia de Pagamentos</a>.
          </p>
        </div>
      </footer>

    </div>
  );
}
