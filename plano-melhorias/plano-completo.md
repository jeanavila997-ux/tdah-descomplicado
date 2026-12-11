# Plano completo de melhorias — TDAH Descomplicado

## Objetivo e decisões

Evoluir a landing atual para oferecer uma biblioteca pessoal gratuita, com arquivos e alterações disponíveis offline e sincronizados com Supabase quando houver conexão. O ebook comercial e os bônus serão destinados a compradores, com acesso associado a uma conta e compra válida. Preservar a landing, o checkout real e a experiência já existente durante a transição.

Importações devem preservar o arquivo original. A exportação deve permitir baixá-lo; conversões adicionais serão disponibilizadas apenas quando tecnicamente viáveis, indicando limites e possíveis perdas. Os formatos prioritários são PDF, EPUB, imagens e texto; outros arquivos poderão ser armazenados e baixados sem promessa de visualização ou conversão universal.

Este documento registra o plano e o diagnóstico anterior às correções. O botão do checkout simulado foi direcionado à Cakto e a compilação dos capítulos foi corrigida. Nenhuma ativação de serviço, migração ou publicação foi realizada; as demais etapas permanecem pendentes.

## Levantamento dos PRs e estado atual

Foram inspecionados os nove PRs fechados disponíveis durante a análise; todos estão mesclados. Os PRs #1 e #2 adicionaram o Meta Pixel e corrigiram uma quebra de build; #3 e #4 ajustaram checkout e oferta; #5 removeu alegações e adicionou UTMs; #6 é um merge para uma branch intermediária, sem arquivos no diff; #7 atualizou a faixa do Vite; #8 otimizou assets; #9 adicionou orientações editoriais para ebooks, sem implementar importação ou geração EPUB.

O checkout analisado localmente está em `c701be7`; o `main` remoto avançou durante a análise e o diff remoto acrescenta apenas `skills/ebooks/SKILL.md`. Antes de implementar, atualizar a referência e rever eventuais mudanças posteriores. A descrição de #7 pedia atualização do lockfile; no estado atual o lockfile já registra Vite 6.4.6, compatível com `^6.4.4`, portanto não se deve presumir que ainda haja divergência.

### Problemas e riscos com evidência

1. **Prioridade crítica — pagamento simulado acessível (corrigido localmente):** na análise inicial, o botão do cabeçalho em `src/App.tsx` abria `CheckoutModal` mesmo após a mudança de #3 para a Cakto. O componente contém formulário de cartão/CVV, Pix fictício e confirmação simulada. O botão agora usa o checkout real; não ativar o simulador como pagamento.
2. **Prioridade crítica — ebook público:** `public/leitor.html` incorpora e baixa `public/sistema-atrito-zero.pdf`; `server.js` serve arquivos públicos sem autenticação. Isso é incompatível com a decisão de reservar o ebook aos compradores. Migrar a distribuição para armazenamento privado e verificar permissão no servidor. Cópias já distribuídas não podem ser revogadas; URLs antigas e caches exigem plano de transição.
3. **Prioridade alta — compilação não idempotente (corrigida localmente):** `scripts/compile_ebook.py` incluía todos os `.md` de `content/`, inclusive o próprio `sistema-atrito-zero.md` gerado. A seleção agora limita os arquivos a capítulos numerados, com teste de execução repetida.
4. **Prioridade alta — qualidade e entrega:** não foram encontrados testes automatizados nem workflows no checkout inspecionado; o `lint` executa apenas TypeScript. PRs registram validações incompletas e ausência de checks em alguns casos. Acrescentar testes e CI para build, tipos e fluxos críticos; não tratar a ausência de checks como prova de falha em produção.
5. **Prioridade média — Pixel e checkout:** #1 e #2 deixaram o script e o fallback do Pixel no HTML; #3 e #5 usam redirecionamento e repasse controlado de UTMs. Confirmar consentimento e política de privacidade antes de ativar rastreamento, evitar eventos duplicados e testar os dois layouts e a chegada de parâmetros ao checkout. A entrega real dos eventos depende de validação externa.
6. **Prioridade média — mídia:** #8 usa FLAC e WebP; verificar reprodução em navegadores-alvo, erros do player, custo de tráfego e fallback adequado se necessário, sem presumir incompatibilidade comprovada.
7. **Prioridade média — documentação e PDF:** `README.md` ainda descreve AI Studio/Gemini, enquanto o servidor atual só expõe health check e arquivos estáticos. O exportador Python usa `markdown` e Playwright, sem manifesto de dependências Python identificado. Documentar dependências, geração reproduzível e diferenças entre publicação do ebook e biblioteca de usuários.

## Etapas de implementação

### 1. Estabilização imediata

- Remover a entrada de checkout simulado e encaminhar todos os botões à Cakto por `buildCheckoutUrl`, preservando lista permitida e limite de UTMs; remover coleta local de cartão/CVV e mensagens falsas.
- Corrigir compilação dos capítulos e verificar o PDF gerado, mantendo a identidade visual e os avisos educacionais. Cobrir repetição de compilação e arquivos inválidos.
- Adicionar CI e testes essenciais de checkout, UTMs, build e acesso a conteúdo. Revisar textos, preço/taxas e links com os dados reais da Cakto; não afirmar que anúncios ou entrega foram aprovados sem confirmação.
- Definir o procedimento de retirada do PDF público em conjunto com a etapa de acesso pago, para não interromper compradores legítimos.

### 2. Conta e fundação Supabase

- Criar projeto e ambientes separados de desenvolvimento e produção; gerenciar chaves e segredos fora do repositório, sem expor credenciais privilegiadas no navegador.
- Implementar cadastro por email e senha, confirmação de email, login, logout e recuperação de senha com Supabase Auth; UX acessível, estados de carregamento e erros claros. Não implementar armazenamento próprio de senhas.
- Modelar perfis, documentos, versões/metadados, progresso, preferências e direitos de acesso em Postgres; aplicar migrações versionadas, RLS e políticas restritivas por usuário tanto no banco quanto no Storage privado.
- Verificar posse e vínculo de conta para compras: integrar eventos confirmados da Cakto por webhook autenticado conforme capacidades e documentação do provedor, com idempotência, tratamento de reembolso/cancelamento, auditoria e reconciliação. Não confiar apenas em redirecionamentos ou email informado pelo navegador. A política de associação segura ao comprador e o tratamento de compras antigas devem ser definidos antes da ativação.
- Retirar o PDF do diretório público somente após validar acesso de compradores e migração; servir arquivos comerciais por autorização de curta duração. Downloads já feitos permanecerão acessíveis.

### 3. Biblioteca pessoal e formatos

- Criar área de biblioteca com importar, listar, pesquisar, abrir, renomear, organizar, excluir e baixar; informar progresso, formatos, falhas e espaço utilizado. Biblioteca gratuita é separada do catálogo comercial.
- Preservar bytes e metadados originais; validar extensão e conteúdo, tamanho, tipos suportados e erros de leitura/armazenamento. Limites e custos serão definidos antes da liberação, com mensagens claras; arquivos não reconhecidos ficam disponíveis para download, sem execução.
- Implementar leitura acessível de PDF, EPUB, imagens e texto, com progresso e ajustes de leitura; avaliar PDF.js e epub.js quanto a manutenção, licença, bundle, acessibilidade e suporte offline antes de adotá-los. Conteúdo importado deve ser tratado como não confiável: isolar renderização, desabilitar scripts e acesso externo indevido, sanitizar conteúdo e limitar arquivos compactados para evitar abuso.
- Permitir exportação do original e dos metadados do usuário; avaliar bibliotecas de conversão apenas para pares específicos que possam ser testados, sem prometer conversão genérica ou fidelidade integral. Informar quando o arquivo for protegido por DRM, inválido ou não suportado. Não contornar DRM.
- Tratar exportação do ebook editorial separadamente: pipeline Markdown/HTML/PDF existente corrigido e eventual geração EPUB validada, reaproveitando as diretrizes editoriais do PR #9 sem substituir os originais.

### 4. Memória local e sincronização offline

- Usar IndexedDB para metadados, arquivos selecionados, preferências, progresso e uma fila transacional de operações pendentes; usar service worker para shell e recursos necessários offline. Avaliar biblioteca de acesso ao IndexedDB e controle de versão em vez de criar infraestrutura desnecessária.
- Permitir leitura e alterações offline após autenticação e preparação prévios no dispositivo; informar claramente o que está disponível offline, status pendente/sincronizado, indisponibilidade, quota e falhas. Não prometer primeiro login ou acesso a arquivos não baixados sem rede.
- Projetar sincronização por usuário com IDs estáveis, versões, retries com backoff, operações idempotentes e exclusões propagadas; detectar alterações simultâneas e preservar ambas as versões para resolução, sem sobrescrita silenciosa. Definir regras para arquivos grandes e alterações concorrentes.
- Isolar dados entre contas no mesmo navegador; estabelecer política explícita para logout, remoção de conta e dados offline pendentes, sem apagar alterações não sincronizadas silenciosamente. O armazenamento do navegador pode ser removido pelo usuário ou sistema; solicitar persistência quando possível e nunca apresentá-lo como backup garantido.

### 5. Segurança, privacidade e operação

- Minimizar dados pessoais e documentos coletados; definir consentimento para sincronização e rastreamento, retenção, exclusão, exportação, backups/restauração e política de privacidade com revisão jurídica apropriada. Arquivos podem conter dados sensíveis; não enviá-los a serviços de IA ou terceiros sem escolha explícita.
- Testar acesso cruzado, RLS, Storage, expiração de sessão, recuperação de senha, webhook, manipulação de arquivos e renderização isolada. Não colocar tokens privilegiados no cliente nem informações sensíveis em logs.
- Estabelecer backup e restauração testados do banco e arquivos, monitoramento de erros, custos e limites, migrações reversíveis e plano de rollback. Verificar capacidade e configuração reais dos serviços antes de ativar produção.

### 6. Validação e liberação

- Testes automatizados unitários, integração e ponta a ponta: dois layouts e CTAs; atribuição UTM; compra e reembolso simulados com eventos válidos/inválidos; autenticação; isolamento entre usuários; formatos válidos/corrompidos/excessivos; download do original; geração editorial idempotente.
- Exercitar offline/online, reinício do navegador, falhas e retomadas, conflitos em dois dispositivos, exclusão concorrente, falta de espaço e troca de conta; confirmar que dados não são perdidos silenciosamente.
- Validar acessibilidade, responsividade, desempenho e navegadores suportados; testar leitura de PDF/EPUB e áudio em dispositivos reais. Verificar publicação e métricas somente em ambiente autorizado.
- Lançar primeiro correções críticas, depois contas e acesso comercial, depois biblioteca e offline/sincronização, com liberação gradual e rollback. Documentar configuração, testes, operação e suporte.

## Pendências para decisão antes da ativação

- Quotas gratuitas, tamanhos máximos, formatos de conversão específicos, custos e disponibilidade do Supabase.
- Regras para associar com segurança compras Cakto existentes e futuras a contas, validar eventos e lidar com reembolsos.
- Política de preservação/remoção de arquivos locais no logout, duração de acesso offline a conteúdo pago e estratégia de resolução de conflitos.
- Política de privacidade, consentimento do Pixel, manutenção dos backups e responsáveis operacionais.

## Limitações da análise

O diagnóstico inicial foi baseado em inspeção de código, PRs e configuração. Após as correções locais, foram instaladas dependências e executados build, verificação de tipos e teste da compilação. O site publicado, a Cakto, o Pixel e o Supabase não foram verificados.
