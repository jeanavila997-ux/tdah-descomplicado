# Checklist de validação externa

Itens que o repositório não consegue comprovar. Marque cada um depois de verificar no site publicado e nos painéis da Meta e da Cakto.

## Site publicado

- [ ] O código-fonte da página em produção contém o snippet do Meta Pixel com ID `1035453502180423` (comparar com `index.html` da `main`).
- [ ] O último deploy no Hostinger corresponde ao commit da `main`.
- [ ] `/api/health` responde 200.
- [ ] `public/sistema-atrito-zero.pdf` pode ser baixado por URL direta. Decidir a retirada junto com o acesso pago (plano, etapa 1).

## Meta (Events Manager e campanha)

- [ ] `PageView` e `InitiateCheckout` aparecem ao abrir a landing e clicar no botão de compra.
- [ ] Definir de onde sai o evento `Purchase`. Hoje não existe disparo no front; se ele vier da integração Cakto → Meta, confirmar que não há duplicidade.
- [ ] A campanha usa o objetivo "Conversões" com o evento de otimização correto.

## Cakto

- [ ] O link `pay.cakto.com.br/9u9w6q4_940459` abre o produto certo, com o preço esperado (R$ 47).
- [ ] A taxa de R$ 0,99 citada na página confere com a cobrança real no checkout.
- [ ] A política de reembolso descrita na página (7 dias, 100% do valor, sem justificativa) confere com a configuração da Cakto.
- [ ] Um acesso com `?utm_source=teste&utm_campaign=teste` chega ao checkout com esses parâmetros.

## Privacidade

- [ ] Política de privacidade publicada e consentimento definido antes de manter o Pixel ativo (plano, item 5).
- [ ] Não há captura de e-mail ativa no app. Se a página for usar lista de e-mails, criar o backend antes de divulgar.

## Conteúdo

- [ ] Textos sobre TDAH e produtividade revisados quanto a alegações de saúde e promessas de resultado.
- [ ] Nome do produto na página (Sistema Atrito Zero) e nome usado nos anúncios conferidos para não haver divergência.
