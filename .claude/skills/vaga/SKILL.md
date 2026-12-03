---
name: vaga
description: Analisa uma vaga e prepara a candidatura — aderência ao perfil, lacunas, currículo adaptado e carta de apresentação, usando só fatos reais. Uso — /vaga <texto da vaga ou link>
---

Vaga: $ARGUMENTS

Todo o material fica em `candidaturas/` — pasta **privada, fora do Git** (o repositório é público). Antes de
escrever qualquer arquivo, confirme que `candidaturas/` está no `.gitignore`; se não estiver, pare e avise.

## 1. Obter a vaga
- Se for um link, leia a página. Links do LinkedIn e de alguns ATS exigem login: se não conseguir ler,
  peça para o usuário colar o texto da vaga.
- Extraia: empresa, cargo, senioridade, modelo (remoto/híbrido/presencial) e local, requisitos **obrigatórios**,
  **desejáveis**, responsabilidades, stack e palavras-chave.
- Crie a pasta `candidaturas/AAAA-MM-DD-empresa-cargo/` (minúsculas, hífens, sem acentos) e salve `vaga.md`
  com o texto original e a extração.

## 2. Análise de aderência
Use o agente `recrutador`, passando a pasta da vaga. Salve o resultado em `analise.md`, contendo:
- tabela requisito × evidência (forte / parcial / ausente) e o percentual de aderência;
- o que destacar mais, o que falta de verdade e como tratar cada lacuna (estudar, projeto, mencionar com honestidade);
- as perguntas prováveis da entrevista.

Se a aderência for **abaixo de 50%**, diga isso com clareza antes de seguir e pergunte se vale continuar.

## 3. Currículo adaptado
1. Rode `node scripts/curriculo-vaga.mjs candidaturas/<pasta>`.
2. Preencha `candidaturas/<pasta>/ajustes.js`: resumo direcionado à vaga (use o agente `redator`), destaques
   reordenados com o que a vaga pede primeiro, trabalhos em destaque escolhidos e competências reordenadas.
   **Só reordenar, selecionar e reescrever fatos de `data/content.js`. Nunca acrescentar.**
3. Use as palavras-chave da vaga onde elas descrevem algo que ele realmente faz (ajuda no ATS), sem empilhar termos.

## 4. Carta e mensagem
Com o agente `redator`, gere em `carta.md`:
- carta de apresentação (250–350 palavras), ligando 2 evidências reais aos requisitos da vaga;
- mensagem curta para o recrutador no LinkedIn (até 300 caracteres).

## 5. Entrega
Resuma em poucas linhas: aderência (%), 3 pontos fortes para esta vaga, as lacunas e como tratá-las, e os
arquivos gerados. Diga como gerar o PDF: abrir `candidaturas/<pasta>/curriculo.html` no navegador →
"Baixar PDF / Imprimir". Sugira treinar com `/entrevista candidaturas/<pasta>`.

Nunca envie candidatura, mensagem ou e-mail em nome do usuário: ele envia.
