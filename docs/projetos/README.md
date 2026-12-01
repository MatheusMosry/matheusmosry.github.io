# Projetos independentes — visão geral

Objetivo: ter no portfólio trabalhos **públicos e verificáveis**, que espelhem o que é feito em Revenue Control
(banco de dados, automação e prévia de receita) **sem usar nenhum dado da TIM**.

Os três projetos usam a **mesma base pública** e se encaixam como camadas de uma pequena plataforma de dados.
Isso transmite mais senioridade do que notebooks soltos sobre temas diferentes.

**Base de dados:** [Brazilian E-Commerce Public Dataset by Olist](https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce)
(Kaggle, licença CC BY-NC-SA 4.0). Cerca de 100 mil pedidos reais e anonimizados de 2016 a 2018, com itens,
pagamentos, clientes, vendedores e avaliações.

---

## Ordem recomendada

| Ordem | Projeto | Roteiro | O que demonstra | Número principal (a medir) |
|---|---|---|---|---|
| 1º | **Prévia de receita mensal com backtesting** | [previa-de-receita.md](previa-de-receita.md) | Previsão de receita: o diferencial do seu perfil | Erro da prévia por dia do mês (ex.: WAPE no dia 10) |
| 2º | **Pipeline de dados com Airflow e dbt** | a escrever | Banco de dados e engenharia: ingestão, modelagem dimensional, testes de qualidade | Testes de qualidade, tempo de carga |
| 3º | **Consultas em linguagem natural sobre o data warehouse** | a escrever | Automação com IA, avaliada com rigor | Acurácia em um conjunto de perguntas com resposta conhecida |
| opcional | **Detecção de faturamento indevido** | a escrever | Revenue assurance: dados sintéticos de cobrança com erros inseridos, conciliação e detecção de anomalias | Precisão e recall na detecção |

**Por que a prévia vem primeiro:** é o projeto mais próximo do seu trabalho real e o mais raro de encontrar em
portfólios. Ele começa lendo os CSVs diretamente. Quando o pipeline (projeto 2) existir, a prévia passa a ler
do data warehouse, e esse "antes e depois" também entra no relato.

---

## Padrão mínimo para publicar um projeto

Um projeto só entra no site quando tiver:

- [ ] Repositório público no GitHub, com nome claro (ex.: `previa-receita`).
- [ ] README escrito como **estudo de caso**: contexto, dados, método, resultado com figura, limitações e como rodar.
- [ ] Código reprodutível: `requirements.txt` ou `pyproject.toml`, instruções para baixar os dados e um comando para rodar.
- [ ] Testes básicos (em especial, os que garantem que não há vazamento de dados futuros).
- [ ] Um **resultado medido**, que vira o número principal no portfólio.
- [ ] Nenhum dado, nome de tabela, valor ou processo interno da TIM.

## Como colocar no site quando terminar

No Claude Code, nesta pasta:

```
/atualizar concluí o projeto de prévia de receita: repositório https://github.com/MatheusMosry/previa-receita, WAPE de x% no dia 10, cobertura do intervalo de 80% foi y%
```

O agente preenche `personalProjects` em `data/content.js` e muda `visible` para `true`. A seção **Projetos**
aparece no site e no currículo automaticamente.

## Sobre usar IA para desenvolver os projetos

Use o Claude Code para acelerar o que é estrutura (esqueleto do repositório, configuração de Docker, testes,
revisão de texto), mas **escreva você mesmo a lógica central**: a definição da receita, o backtesting e os
modelos. Numa entrevista, vão perguntar por que você fez cada escolha, e o projeto só vale se você souber defender.
