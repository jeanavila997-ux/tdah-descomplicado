// Link do checkout da Cakto + repasse dos parâmetros de campanha (UTM) que vieram
// no endereço da landing. Sem isso, a Cakto não sabe de qual anúncio veio a venda.
const CHECKOUT_URL = "https://pay.cakto.com.br/9u9w6q4_940459";

// Só repassa parâmetros de rastreio conhecidos, com tamanho limitado.
const PARAMS_REPASSADOS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck"];
const TAMANHO_MAXIMO = 200;

export function buildCheckoutUrl(search: string = window.location.search): string {
  const origem = new URLSearchParams(search);
  const destino = new URL(CHECKOUT_URL);
  for (const nome of PARAMS_REPASSADOS) {
    const valor = origem.get(nome);
    if (valor && valor.length <= TAMANHO_MAXIMO) {
      destino.searchParams.set(nome, valor);
    }
  }
  return destino.toString();
}
