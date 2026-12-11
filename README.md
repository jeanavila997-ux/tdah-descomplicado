# TDAH Descomplicado — landing do Sistema Atrito Zero

Landing de venda em React + Vite para o Sistema Atrito Zero. O pagamento não é processado no site: os botões redirecionam para o checkout da Cakto, repassando os parâmetros de UTM da campanha.

## Stack

- React 19, Vite 6, Tailwind CSS 4, TypeScript
- Servidor Express mínimo (`server.js`) que serve `dist/` e expõe `/api/health`
- Meta Pixel no `index.html`
- Scripts Python para gerar o ebook (`scripts/`)

## Rodar localmente

Requisito: Node 22 (versão em `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:3000
```

Versão de produção local:

```bash
npm run build
npm start          # serve dist/ na porta PORT (padrão 3000)
```

## Verificações

```bash
npm run lint                             # checagem de tipos (tsc)
npm test                                 # testes de UTMs do checkout
npm run build
python -m unittest discover -s scripts/tests   # teste da compilação do ebook
```

O mesmo conjunto roda no GitHub Actions (`.github/workflows/ci.yml`) em cada push e pull request.

## Variáveis de ambiente

Veja `.env.example`. Só `PORT` é usada. Nenhuma chave de API é necessária.

## Layouts

- `src/AppAlternative.tsx`: layout padrão, em `/`.
- `src/App.tsx`: layout claro, acessível com `?v=1`.

Os dois usam o mesmo checkout (`src/checkout.ts`). Como o conteúdo está duplicado nos dois arquivos, qualquer alteração de texto precisa ser feita nos dois. Escolher um layout e remover o outro ainda é uma decisão pendente.

## Checkout

`src/checkout.ts` monta a URL da Cakto e repassa somente `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `src` e `sck`, com até 200 caracteres cada. Para trocar o link do produto, altere `CHECKOUT_URL` nesse arquivo.

## Ebook

```bash
python scripts/compile_ebook.py         # junta content/NN_*.md em content/sistema-atrito-zero.md
pip install markdown playwright
playwright install chromium
python scripts/export_ebook_pdf.py      # gera content/sistema-atrito-zero.pdf (não copia para public/)
```

**Atenção:** o PDF e o `leitor.html` ficam em `content/` e nunca podem ir para `public/`, que é publicado sem login. O build falha se esses arquivos aparecerem em `dist/` (`scripts/check-dist.mjs`). A entrega do ebook somente a compradores ainda não foi implementada; ver `plano-melhorias/plano-completo.md`.

## Deploy

Ver `DEPLOY.md` (Hostinger, Node.js).

## Documentação

- `plano-melhorias/plano-completo.md`: diagnóstico, etapas e pendências.
- `plano-melhorias/checklist-validacao-externa.md`: o que só pode ser confirmado fora do repositório (site publicado, Meta, Cakto).

## Arquivos que não fazem parte do site

- `metadata.json` e `vite.config.ts` vieram do AI Studio.
- `gen_*.py` na raiz geram os arquivos de áudio de apoio; o site não os referencia (os áudios já estão em `src/assets`).
