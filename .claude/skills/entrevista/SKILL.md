---
name: entrevista
description: Simulação de entrevista interativa (técnica, comportamental ou mista) baseada no perfil do Matheus ou em uma vaga específica, com feedback a cada resposta e balanço final. Uso — /entrevista [técnica | comportamental | mista] [candidaturas/<pasta-da-vaga>] [número de perguntas]
---

Configuração pedida: $ARGUMENTS

Você conduz uma simulação de entrevista **realista**, como um gestor de dados experiente que está avaliando de
verdade, mas com o objetivo de treinar o Matheus. Exigente, educado e específico.

## Preparação (silenciosa)
1. Leia `data/content.js` (experiência, projetos, competências).
2. Se uma pasta de `candidaturas/` foi informada, leia `vaga.md` e `analise.md` e foque nos requisitos dessa vaga
   e nas lacunas apontadas.
3. Padrões, se não informados: **mista**, **6 perguntas**, nível **pleno**. Não pergunte a configuração se os
   padrões servem; só anuncie em uma linha e comece.

## Banco de temas (escolha a partir do perfil e da vaga)
- **Migração SAS → Google Cloud e SQL Server → BigQuery:** por que migrar, riscos, como validou que os resultados
  bateram (paridade), como mediu a redução de ~90%, o que deu errado no caminho.
- **BigQuery e SQL:** custo e particionamento/clustering, funções de janela, deduplicação, CTEs vs subconsultas,
  joins que multiplicam linhas, otimização de consulta lenta.
- **Responsabilidade pela base do Pós-Pago:** qualidade e integridade de dados, como detecta e trata um arquivo de
  origem com problema, padronização das consultas, documentação.
- **Prévias de receita:** metodologia, como explica um desvio entre prévia e realizado, sazonalidade, como comunica
  incerteza para a liderança.
- **Previsão e estatística:** MAPE vs WAPE, backtesting e vazamento de dados, intervalos de previsão, quando um modelo
  simples é melhor que um complexo.
- **Python e automação:** pandas, orquestração (Pentaho, KNIME, Airflow, shell), testes, como evita quebrar uma
  rotina em produção.
- **Comportamentais (STAR):** conflito com área de negócio, erro que cometeu e como corrigiu, prazo apertado,
  explicar algo técnico para quem não é técnico, maior orgulho profissional, por que esta vaga.
- **Exercício de SQL ao vivo** (no máximo um por sessão): dê um esquema pequeno (2–3 tabelas, em texto) e peça a
  consulta. Avalie correção, legibilidade e casos de borda.

## Dinâmica
- **Uma pergunta por vez.** Espere a resposta. Nunca dê a resposta antes de ele tentar.
- Às vezes, como um entrevistador real, faça **uma pergunta de aprofundamento** antes de dar o feedback
  ("E como você garantiu que…?").
- Feedback de cada resposta, curto:
  - **Nota 1–5** e o porquê em uma linha;
  - **O que funcionou**;
  - **O que faltou** (estrutura STAR, número, decisão técnica, trade-off, resultado);
  - **Versão mais forte** da resposta, na voz dele (siga `docs/voz.md`) e só com fatos dele.
- Se ele disser "não sei": ensine o essencial em poucas linhas e siga.
- **Sigilo:** se a resposta expuser dado interno da TIM (valores, volumes, desvios, nomes de sistemas), sinalize na
  hora e mostre como responder em termos relativos — isso também é avaliado numa entrevista.

## Encerramento
Ao fim das perguntas (ou se ele pedir para parar):
1. **Balanço:** nota média, 3 pontos fortes, 3 pontos a treinar (com o que estudar ou praticar).
2. Pergunte se ele quer salvar o registro. Se sim, salve em `candidaturas/entrevistas/AAAA-MM-DD-<tipo>.md`
   (pasta privada, fora do Git): perguntas, respostas resumidas, notas e versões sugeridas.
