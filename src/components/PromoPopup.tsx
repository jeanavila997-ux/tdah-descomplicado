import {useEffect, useRef, useState} from 'react';

/**
 * PromoPopup — pop-up de divulgação (plano-ebooksaude-revisado.txt, seção 5.6).
 * Mostra 1x por session (sessionStorage), 12s após o carregamento.
 * Fecha por X, tecla ESC ou clique no fundo. Pop-up estático, sem CTA de checkout.
 */

const OFERTA = '20% de desconto no primeiro período';
const CODIGO = 'UWEJEANAVLAH';
const LINK_OFICIAL = 'https://www.hostinger.com/br?REFERRALCODE=UWEJEANAVLAH';

const RECEBE = [
  {icone: '📋', titulo: 'Plano Personalizado', texto: 'alimentação adequada ao seu tipo biológico'},
  {icone: '🧠', titulo: 'Mapeamento Mental', texto: 'entendimento completo do seu padrão alimentar'},
  {icone: '📱', titulo: 'Acompanhamento Digital', texto: 'acesso ao app com trackers e lembretes'},
  {icone: '👥', titulo: 'Comunidade Exclusiva', texto: 'grupo de apoio com objetivos similares'},
  {icone: '🎯', titulo: 'Sessões de Coaching', texto: 'orientação personalizada semanal'},
];

const BENEFICIOS = [
  'Perda de peso saudável sem fome constante',
  'Energia constante durante o dia',
  'Sono de qualidade melhorado',
  'Clareza mental e foco aumentados',
  'Redução de inflamações corporais',
  'Melhora nos exames de sangue',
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
            Sistema Atrito Zero — Transformando sua saúde
          </h2>
          <p className="mt-1 text-sm text-white/85">
            Você já tentou emagrecer, ganhar energia ou melhorar sua saúde, mas desistiu no meio do caminho?
          </p>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm leading-relaxed text-slate-600">
            O <strong className="text-slate-800">Sistema Atrito Zero</strong> foi criado para mudar essa história.
            Não é mais outra dieta restritiva ou exercício exaustivo. É um sistema completo de
            otimização metabólica que trabalha <strong className="text-slate-800">com o seu corpo, não contra ele</strong>.
          </p>

          <h3 className="mt-5 text-xs font-bold tracking-wide text-brand-primary uppercase">
            ✅ O que você vai receber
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
            🌟 Benefícios comprovados
          </h3>
          <ul className="mt-2 space-y-1">
            {BENEFICIOS.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm leading-snug text-slate-600">
                <span aria-hidden="true" className="mt-0.5 shrink-0">✅</span>
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-xl border-2 border-dashed border-brand-primary bg-brand-highlight p-4 text-center">
            <p className="text-[15px] leading-snug text-slate-800">
              <strong>{OFERTA}</strong> ao usar o código:
            </p>
            <p className="mt-2 inline-block rounded-lg bg-brand-primary px-3.5 py-1.5 font-mono text-sm font-bold tracking-wider text-white">
              {CODIGO}
            </p>
            <p className="mt-2 text-[11px] leading-snug text-slate-500">
              Válido apenas para novos assinantes via link oficial. Não vale para renovação
              nem compra já feita. Não acumula com outros cupons.
            </p>
          </div>

          <h3 className="mt-5 text-xs font-bold tracking-wide text-brand-primary uppercase">
            📅 Como começar
          </h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-snug text-slate-600">
            <li>Clique no botão abaixo para acessar o site oficial</li>
            <li>
              Use o código <strong className="font-mono text-brand-primary">{CODIGO}</strong> para
              garantir {OFERTA.toLowerCase()}
            </li>
            <li>Preencha o questionário inicial</li>
            <li>Receba seu plano personalizado em até 24h</li>
          </ol>

          <a
            href={LINK_OFICIAL}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="mt-5 block rounded-xl bg-brand-primary px-4 py-3.5 text-center text-sm font-bold text-white shadow-lg transition hover:bg-brand-primary/85"
          >
            ACESSAR SITE OFICIAL COM DESCONTO →
          </a>
        </div>

        <div className="border-t border-slate-100 px-6 py-3 text-center text-[11px] leading-relaxed text-slate-400">
          Desenvolvido por Jean Carlos de Avila — Sistemas de otimização de saúde pessoal
          <br />
          Código de indicação válido até 31/12/2026
        </div>
      </div>
    </div>
  );
}
