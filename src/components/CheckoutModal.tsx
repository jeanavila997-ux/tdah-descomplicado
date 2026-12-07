import React, { useState, useEffect } from "react";
import { X, Lock, CheckCircle, CreditCard, QrCode, Mail, ShieldCheck, Sparkles, Timer, BookOpen } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<number>(1); // 1: Email, 2: Payment, 3: Success
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [showCopyToast, setShowCopyToast] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  
  // Card states
  const [cardNumber, setCardNumber] = useState<string>("");
  const [cardName, setCardName] = useState<string>("");
  const [cardExpiry, setCardExpiry] = useState<string>("");
  const [cardCvv, setCardCvv] = useState<string>("");

  // Timer states (10:00 countdown)
  const [timeLeft, setTimeLeft] = useState<number>(600); // 10 minutes in seconds

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!email.includes("@")) {
        setEmailError("Por favor, insira um e-mail válido contendo '@'.");
        return;
      }
      setEmailError(null);
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleMockSuccess = () => {
    setStep(3);
  };

  return (
    <div className="fixed inset-0 bg-brand-text/50 backdrop-blur-sm z-9999 flex items-center justify-content-center p-4">
      <div className="bg-white border border-brand-muted w-full max-w-lg rounded-2xl shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Copy Success Toast */}
        {showCopyToast && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-1000 bg-emerald-600 text-white text-xs px-4 py-2 rounded-full shadow-lg font-semibold flex items-center gap-1.5 animate-calm-pulse">
            <CheckCircle className="h-4 w-4" />
            <span>Copiado para a área de transferência!</span>
          </div>
        )}
        
        {/* Reservation Alert Timer Bar */}
        {step < 3 && (
          <div className="bg-brand-highlight text-brand-accent px-4 py-2 flex items-center justify-content-center gap-2 border-b border-brand-accent/15 text-xs font-mono font-bold">
            <Timer className="h-4 w-4 animate-pulse" />
            <span>OFERTA RESERVADA POR: {formatTime(timeLeft)} MINUTOS</span>
          </div>
        )}

        {/* Modal Header */}
        <div className="p-5 border-b border-brand-muted flex justify-between items-center bg-brand-bg/50">
          <div>
            <h3 className="font-display font-bold text-lg text-brand-text">
              {step === 1 && "Passo 1: Onde enviar seu material?"}
              {step === 2 && "Passo 2: Escolha a forma de pagamento"}
              {step === 3 && "✨ Pagamento Concluído com Sucesso!"}
            </h3>
            <p className="text-xs text-brand-text/50">
              {step < 3 ? "Processamento 100% criptografado e seguro" : "Seu cérebro agradece pela decisão"}
            </p>
          </div>
          {step < 3 && (
            <button
              onClick={onClose}
              className="text-brand-text/40 hover:text-brand-text p-1 rounded-full hover:bg-brand-muted transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto no-scrollbar flex-1">
          {step === 1 && (
            <form onSubmit={handleNextStep} className="space-y-5">
              <div className="p-4 bg-brand-primary/5 rounded-xl border border-brand-primary/10 flex gap-3">
                <Mail className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
                <p className="text-xs text-brand-text/80 leading-relaxed">
                  Insira o seu melhor e-mail abaixo. É para este endereço que enviaremos o link de download imediato dos PDFs, planilhas e áudios de resgate de foco.
                </p>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-brand-text/70 uppercase tracking-wider mb-2">
                  Seu endereço de e-mail:
                </label>
                <input
                  type="email"
                  required
                  placeholder="exemplo@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none text-base transition-colors ${
                    emailError ? "border-red-500 focus:border-red-500" : "border-brand-muted focus:border-brand-primary"
                  }`}
                />
                {emailError && (
                  <p className="text-red-500 text-xs mt-1.5 font-medium flex items-center gap-1">
                    <span>⚠️</span> {emailError}
                  </p>
                )}
              </div>

              {/* Order Summary Preview */}
              <div className="border border-brand-muted rounded-xl p-4 bg-brand-bg">
                <span className="text-[10px] font-mono font-bold text-brand-text/40 uppercase tracking-widest block mb-2">Resumo da Compra</span>
                <div className="flex justify-between text-sm font-medium text-brand-text mb-1">
                  <span>Sistema Atrito Zero (Completo + Bônus)</span>
                  <span className="text-brand-primary">R$ 47,00</span>
                </div>
                <div className="flex justify-between text-[11px] text-brand-text/50">
                  <span>Garantia de Adaptação Incondicional</span>
                  <span>Grátis</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white font-display font-bold py-4 rounded-xl text-sm uppercase tracking-wider transition-colors shadow-md cursor-pointer"
              >
                Ir para o Pagamento Seguro
              </button>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-6">
              {/* Payment Methods Tabs */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("pix")}
                  className={`py-3 px-4 rounded-xl border font-semibold text-sm flex items-center justify-content-center gap-2 transition-all ${
                    paymentMethod === "pix"
                      ? "border-brand-primary bg-brand-primary/5 text-brand-primary"
                      : "border-brand-muted text-brand-text/60 hover:bg-brand-bg"
                  }`}
                >
                  <QrCode className="h-4 w-4" />
                  <span>Pix (Imediato)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`py-3 px-4 rounded-xl border font-semibold text-sm flex items-center justify-content-center gap-2 transition-all ${
                    paymentMethod === "card"
                      ? "border-brand-primary bg-brand-primary/5 text-brand-primary"
                      : "border-brand-muted text-brand-text/60 hover:bg-brand-bg"
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Cartão de Crédito</span>
                </button>
              </div>

              {paymentMethod === "pix" ? (
                /* PIX DESIGN */
                <div className="space-y-4 text-center">
                  <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-xs text-emerald-800 leading-normal">
                    🔥 <strong>Bônus de Aprovação Rápida:</strong> Pagando no Pix, seu acesso é enviado em menos de 10 segundos para <strong>{email}</strong>.
                  </div>

                  {/* Mock QR Code */}
                  <div className="inline-block p-4 border border-brand-muted rounded-2xl bg-brand-bg">
                    <div className="h-40 w-40 bg-brand-text/10 rounded flex items-center justify-content-center relative">
                      <QrCode className="h-28 w-28 text-brand-text/80" />
                      <div className="absolute inset-0 bg-white/85 flex flex-col items-center justify-content-center p-2 rounded">
                        <span className="text-[10px] font-mono font-bold text-brand-primary tracking-widest block uppercase mb-1">Cakto Pay</span>
                        <div className="h-10 w-10 rounded bg-brand-primary/10 flex items-center justify-content-center">
                          <CheckCircle className="h-5 w-5 text-brand-primary" />
                        </div>
                        <span className="text-[9px] font-medium text-brand-text/60 mt-1">Simulador de Qrcode</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-brand-text/40 block mb-1">Chave Pix Copia e Cola</span>
                    <div className="flex gap-2 max-w-sm mx-auto">
                      <input
                        type="text"
                        readOnly
                        value="00020101021226830014br.gov.bcb.pix0125cakto.pay.tdah.descomplicado.47"
                        className="w-full bg-brand-bg text-[10px] font-mono px-3 py-2.5 rounded-lg border border-brand-muted focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText("00020101021226830014br.gov.bcb.pix0125cakto.pay.tdah.descomplicado.47");
                          setShowCopyToast(true);
                          setTimeout(() => setShowCopyToast(false), 3000);
                        }}
                        className="bg-brand-primary text-white text-xs px-3 rounded-lg font-mono font-bold shrink-0 hover:bg-brand-primary/90 transition-colors"
                      >
                        COPIAR
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleMockSuccess}
                    className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-display font-bold py-4 rounded-xl text-sm uppercase tracking-wider transition-colors shadow-md mt-4 flex items-center justify-content-center gap-2 cursor-pointer"
                  >
                    <CheckCircle className="h-5 w-5" />
                    <span>Simular Confirmação do Pix</span>
                  </button>
                </div>
              ) : (
                /* CREDIT CARD DESIGN */
                <form onSubmit={handleNextStep} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-brand-text/60 uppercase tracking-wider mb-1">Número do Cartão:</label>
                    <input
                      type="text"
                      required
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                      className="w-full px-3 py-2.5 rounded-lg border border-brand-muted text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-brand-text/60 uppercase tracking-wider mb-1">Nome Impresso no Cartão:</label>
                    <input
                      type="text"
                      required
                      placeholder="JOÃO S SILVA"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                      className="w-full px-3 py-2.5 rounded-lg border border-brand-muted text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-brand-text/60 uppercase tracking-wider mb-1">Validade (MM/AA):</label>
                      <input
                        type="text"
                        required
                        placeholder="12/30"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                        className="w-full px-3 py-2.5 rounded-lg border border-brand-muted text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-brand-text/60 uppercase tracking-wider mb-1">Código CVV:</label>
                      <input
                        type="password"
                        required
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        className="w-full px-3 py-2.5 rounded-lg border border-brand-muted text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white font-display font-bold py-4 rounded-xl text-sm uppercase tracking-wider transition-colors shadow-md mt-4 cursor-pointer"
                  >
                    Simular Pagamento R$ 47,00
                  </button>
                </form>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-6 space-y-6">
              <div className="inline-flex items-center justify-content-center h-20 w-20 rounded-full bg-brand-primary/10 text-brand-primary mb-2">
                <Sparkles className="h-10 w-10 animate-calm-pulse" />
              </div>

              <div>
                <h4 className="font-display font-extrabold text-2xl text-brand-text mb-2">
                  Seu Acesso está Liberado!
                </h4>
                <p className="text-sm text-brand-text/80 max-w-sm mx-auto leading-relaxed">
                  Acesso liberado! Um e-mail de confirmação foi disparado para <strong>{email || "seu e-mail"}</strong>. Seu cérebro está pronto para as micro-vitórias!
                </p>
              </div>

              <a
                href="/leitor.html"
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-display font-bold py-4 rounded-xl text-sm uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 no-underline"
              >
                <BookOpen className="h-5 w-5" />
                Abrir o Ebook Agora
              </a>

              {/* Steps checklist for dopamine */}
              <div className="border border-brand-muted rounded-xl p-5 bg-brand-bg text-left max-w-sm mx-auto space-y-3">
                <span className="text-[10px] font-mono font-bold text-brand-primary uppercase tracking-widest block mb-1">
                  Seu Próximo Ritmo Dopaminérgico:
                </span>
                <div className="flex gap-3 text-xs text-brand-text/90">
                  <span className="text-brand-primary font-bold">1.</span>
                  <p>Abra sua caixa de entrada (e confira o Spam/Promoções).</p>
                </div>
                <div className="flex gap-3 text-xs text-brand-text/90">
                  <span className="text-brand-primary font-bold">2.</span>
                  <p>Baixe a planilha <strong>'Segundo Cérebro de Atrito Zero'</strong> e o PDF.</p>
                </div>
                <div className="flex gap-3 text-xs text-brand-text/90">
                  <span className="text-brand-primary font-bold">3.</span>
                  <p>Escute o áudio de resgate de 5 minutos antes do seu próximo projeto entediante.</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-display font-bold py-3 rounded-xl text-sm uppercase tracking-wider transition-colors cursor-pointer"
              >
                Voltar à Página Principal
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer Trust Badges */}
        {step < 3 && (
          <div className="p-4 bg-brand-bg border-t border-brand-muted flex items-center justify-content-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-primary" />
              <span className="text-[10px] font-mono text-brand-text/60">Checkout Processado pela Cakto</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-brand-text/40" />
              <span className="text-[10px] font-mono text-brand-text/40">Conexão Segura SSL</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
