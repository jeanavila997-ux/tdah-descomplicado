import {useEffect, useRef, useState} from 'react';
import {buildCheckoutUrl} from '../checkout';

/**
 * PromoPopup — pop-up de divulgação do produto real (e-book Sistema Atrito Zero,
 * R$ 47, checkout Cakto, garantia de 7 dias).
 * Mostra 1x por sessão (sessionStorage), 12s após o carregamento.
 * Fecha por X, tecla ESC ou clique no fundo. O CTA vai para o checkout da Cakto
 * repassando os parâmetros de campanha (UTM) da URL, como o resto da página.
 */

const RECEBE = [
  {
    icone: '🎯',
    titulo: 'Módulo 1 — Hack do Hiperfoco Consciente',
    texto: 'a física da paralisia + protocolo de aquecimento cognitivo em 3 minutos',
  },
  {
    icone: '🧠',
    titulo: 'Módulo 2 — Segundo Cérebro de Atrito Zero',
    texto: 'regra dos 3 cliques e lembretes invisíveis, com planner incluso',
  },
  {
    icone: '📋',
    titulo: 'Módulo 3 — Planejamento Não Linear',
    texto: 'listas e calendários que aceitam a flutuação do seu ânimo',
  },
  {
    icone: '🎁',
    titulo: 'Bônus — Guia de Resgate de Foco',
    texto: '6 roteiros guiados de 5 minutos para reverter crises de procrastinação',
  },
];

const BENEFICIOS = [
  {icone: '🎯', texto: 'Hiperfoco sob demanda — menos correria na véspera da entrega'},
  {icone: '⏳', texto: 'Zera a paralisia inicial com metas de 5 minutos'},
  {icone: '🧠', texto: 'Menos coisas para guardar de cabeça'},
  {icone: '⚖️', texto: 'Recompensas rápidas que aumentam a energia diária'},
];

const STORAGE_KEY = 'atrito-zero-popup:fechado';

export default function PromoPopup() {
  const [aberto, setAberto] = useState(false);
  const [montado, setMontado] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fechado = sessionStorage.getItem(STORAGE_KEY);
    if (fechado) return;
    const t = window.setTimeout(() => {
      setMontado(true);
      // ativa animação no próximo frame
      requestAnimationFrame(() => setAberto(true));
    }, 12_000);
    return () => window.clearTimeout(t);
  }, []);

  const fechar = () => {
    sessionStorage.setItem(STORAGE_KEY, '1');
    setAberto(false);
    window.setTimeout(() => setMontado(false), 250);
  };

  useEffect(() => {
    if (!montado) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fechar();
    };
    window.addEventListener('keydown', onKey);
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = anterior;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [montado]);

  useEffect(() => {
    if (montado) cardRef.current?.focus();
  }, [montado]);

  if (!montado) return null;

  return (
    <div
      className="fixed inset-0 z-10000 flex items-center justify-center p-4 transition-opacity duration-200"
      style={{
        background: 'rgba(7, 10, 19, 0.62)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        opacity: aberto ? 1 : 0,
      }}
      onClick={fechar}
      role="presentation"
    >
      <div
        ref={cardRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Pop-up de divulgação Sistema Atrito Zero"
        className={`relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white text-slate-800 shadow-2xl outline-none transition-all duration-200 ${aberto ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho */}
        <button
          type="button"
          onClick={fechar}
          aria-label="Fechar pop-up"
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <div className="bg-gradient-to-br from-brand-primary to-brand-accent px-6 py-5 text-center text-white">
          <div className="text-3xl">🚀</div>
          <h2 className="mt-1.5 text-lg font-bold leading-snug">
            Sistema Atrito Zero — Produtividade neuro-compatível
          </h2>
          <p className="mt-1 text-sm text-white/85">
            A culpa não é da sua força de vontade — é do método tradicional.
          </p>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm leading-relaxed text-slate-600">
            Um sistema de produtividade desenhado <strong className="text-slate-800">para mentes
            aceleradas</strong>, com ou sem laudo de TDAH. Nada longo: texto de leitura curta
            pensado para foco curto.
          </p>

          <h3 className="mt-5 text-xs font-bold tracking-wide text-brand-primary uppercase">
            ✅ O que você recebe hoje
          </h3>
          <ul className="mt-2 space-y-1.5">
            {RECEBE.map(({icone, titulo, texto}) => (
              <li key={titulo} className="flex gap-2.5 text-sm leading-snug">
                <span aria-hidden="true">{icone}</span>
                <span>
                  <strong className="text-slate-800">{titulo}</strong> — {texto}
                </span>
              </li>
            ))}
          </ul>

          <h3 className="mt-5 text-xs font-bold tracking-wide text-brand-primary uppercase">
            🌟 O que muda na prática
          </h3>
          <ul className="mt-2 space-y-1">
            {BENEFICIOS.map(({icone, texto}) => (
              <li key={texto} className="flex items-start gap-2 text-sm leading-snug text-slate-600">
                <span aria-hidden="true" className="mt-0.5 shrink-0">{icone}</span>
                {texto}
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-xl border-2 border-dashed border-brand-primary bg-brand-highlight p-4 text-center">
            <p className="text-[15px] leading-snug text-slate-800">
              Tudo isso por <strong className="text-2xl font-extrabold text-brand-primary">R$ 47</strong>,
              com <strong>acesso imediato</strong>
            </p>
            <p className="mt-1.5 text-[13px] leading-snug text-slate-600">
              🛡️ Garantia de <strong>7 dias</strong>, sem perguntas: um e-mail dentro do
              prazo e o reembolso é 100%.
            </p>
          </div>

          <ol className="mt-5 list-decimal space-y-1 pl-5 text-sm leading-snug text-slate-600">
            <li>Clique no botão abaixo</li>
            <li>Pagamento seguro em segundos</li>
            <li>Acesso imediato — comece hoje pelo protocolo de 3 minutos</li>
          </ol>

          <a
            href={buildCheckoutUrl()}
            className="mt-5 block rounded-xl bg-brand-primary px-4 py-3.5 text-center text-sm font-bold text-white shadow-lg transition hover:bg-brand-primary/85"
          >
            Quero Meu Acesso Imediato →
          </a>
        </div>

        <div className="border-t border-slate-100 px-6 py-3 text-center text-[11px] leading-relaxed text-slate-400">
          Material educativo. Não é diagnóstico e não substitui avaliação ou
          acompanhamento profissional.
        </div>
      </div>
    </div>
  );
}
