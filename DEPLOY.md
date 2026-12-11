# Deploy no Hostinger (Node.js)

Este guia explica como publicar o app React/Vite no Hostinger usando o plano de hospedagem Node.js.

## 1. Preparação local

```bash
npm install
npm run build
npm start
```

Acesse `http://localhost:3000` para testar a versão de produção.

## 2. Arquivos enviados para o Hostinger

Envie via FTP/Git/Deploy do painel:

- `package.json`
- `package-lock.json`
- `server.js`
- `.env` (criado no painel, não versionado)
- `.nvmrc` (opcional, define Node 22)
- `dist/` (gerado pelo `npm run build`)

> **Importante:** `node_modules` e `.env` não devem ir para o Git, mas no Hostinger o `npm install` recria o `node_modules` automaticamente se você configurar o deploy para rodá-lo.

## 3. Variáveis de ambiente no Hostinger

No hPanel, vá em **Websites → Seu site → Environment Variables** e adicione:

| Variável | Valor |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `3000` (ou a porta informada pelo Hostinger) |

> O `server.js` já lê `process.env.PORT`. Se o Hostinger exigir outra porta, apenas ajuste a variável no painel.

## 4. Comando de start no Hostinger

No hPanel, defina o comando de start como:

```bash
npm start
```

Ou, se quiser buildar no servidor:

```bash
npm install && npm run build && npm start
```

## 5. Dominio e SSL

1. No hPanel, aponte o domínio/subdomínio para a aplicação Node.js.
2. Ative o SSL gratuito (Let's Encrypt).
3. Aguarde a propagação DNS.

## 6. Health check

O endpoint `/api/health` está disponível para verificar se o servidor está no ar.

## 7. Solução de problemas

| Problema | Causa provável |
|---|---|
| Página branca | `dist/` não foi enviado ou `npm run build` não rodou |
| 404 em rotas | SPA fallback `*` no `server.js` não está funcionando; verifique se `dist/index.html` existe |
| Porta em uso | Ajuste a variável `PORT` no hPanel |
| CSS/JS 404 | Caminhos absolutos do Vite começam com `/`; certifique-se de que o domínio aponta corretamente |

## Endereço em anúncios e links

Use apenas o endereço principal (raiz do domínio) em anúncios, bio e links de campanha. A rota `/tdah` não existe e retorna 404; não usar.
