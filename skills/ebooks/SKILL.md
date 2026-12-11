---
name: ebooks
description: Cria, revisa, organiza e prepara ebooks a partir do conteudo deste repositorio, especialmente arquivos Markdown em content/. Use para planejar sumario, transformar capitulos, padronizar linguagem, revisar legibilidade, montar metadados e preparar uma versao pronta para diagramacao ou exportacao.
---

# Habilidade de eBooks

## Objetivo
Transformar materiais do repositorio em ebooks claros, consistentes, praticos e responsivos, preservando a voz do projeto TDAH Descomplicado.

## Fontes prioritarias
1. Leia os arquivos em `content/` na ordem numerica.
2. Consulte `src/data.ts` para textos exibidos no produto.
3. Nao altere arquivos-fonte sem pedido explicito. Gere novos artefatos em `output/ebooks/`.

## Fluxo obrigatorio

### 1. Definir o produto editorial
Identifique ou proponha tema, promessa central, publico, resultado esperado, formato de saida, extensao e tom. Se faltarem detalhes, adote um ebook pratico em portugues do Brasil, acolhedor, direto e escaneavel.

### 2. Inventariar o conteudo
Liste os arquivos relevantes; separe introducao, capitulos, exercicios, bonus e referencias; detecte repeticoes, lacunas, contradicoes e mudancas de tom; preserve a sequencia numerica quando representar a jornada do leitor.

### 3. Criar a arquitetura
Monte titulo, subtitulo, sumario hierarquico, objetivo de cada capitulo, transicoes, chamadas para acao, conclusao e proximos passos antes da redacao.

### 4. Redigir e editar
Para cada capitulo: abra com uma situacao reconhecivel; explique uma ideia por vez; use paragrafos curtos e subtitulos; inclua exemplo e uma acao pequena; feche com resumo e ponte para o proximo capitulo.

Evite promessas de cura, resultados garantidos, diagnosticos individuais, linguagem culpabilizante, jargao excessivo e afirmacoes medicas sem fonte verificavel.

### 5. Aplicar padrao editorial
- Idioma: portugues do Brasil.
- Titulos em frase normal, sem caixa alta integral.
- Mesma grafia para termos recorrentes.
- Negrito com moderacao.
- Imagens com texto alternativo.
- Links com texto descritivo.
- Evite tabelas largas.
- Nao dependa apenas de cor para comunicar significado.

### 6. Validar conteudo sensivel
Quando houver saude, TDAH, medicacao, sintomas ou tratamento: trate o material como educacional; recomende avaliacao profissional quando apropriado; diferencie experiencia pessoal de evidencia; exija fontes confiaveis para afirmacoes factuais; inclua aviso de que o ebook nao substitui diagnostico ou tratamento profissional.

### 7. Gerar artefatos
Salve em `output/ebooks/<slug>/`:
- `manuscrito.md`
- `sumario.md`
- `metadados.json`
- `checklist.md`
- `fontes.md`
- arquivos finais solicitados, como `ebook.html`, `ebook.pdf` ou `ebook.epub`

Nunca sobrescreva o PDF ou Markdown original sem pedido explicito.

## Checklist de qualidade
- [ ] Promessa clara e realista.
- [ ] Sumario com progressao logica.
- [ ] Cada capitulo entrega uma ideia e uma acao.
- [ ] Tom consistente.
- [ ] Sem promessas medicas ou diagnosticos indevidos.
- [ ] Citacoes e dados possuem fontes.
- [ ] Links, imagens e textos alternativos revisados.
- [ ] Ortografia pt-BR checada.
- [ ] Versao final aberta e inspecionada.

## Formato da resposta
Informe arquivos criados ou alterados, decisoes editoriais, validacoes executadas, pendencias e caminho do artefato final.
