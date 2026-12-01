# Roteiro — Prévia de receita mensal com backtesting

> **Pergunta central:** no dia *d* do mês, com a receita realizada até ontem, quanto o mês vai fechar,
> e com que margem de erro?
>
> É o mesmo problema de uma prévia de receita corporativa, resolvido com dados públicos e com avaliação rigorosa.

---

## 1. Por que este projeto

- **Espelha o seu trabalho** sem expor nada da TIM: prévias, acompanhamento de realizado e explicação de desvios.
- **Mostra rigor**, e não só um modelo: baseline, backtesting sem vazamento, intervalos com cobertura verificada.
- **Quase ninguém faz:** a maioria dos portfólios de previsão ajusta um Prophet num notebook e mostra um gráfico.
  Avaliar a prévia **dia a dia do mês** é o que diferencia.

## 2. Dados

**Fonte:** [Olist — Brazilian E-Commerce Public Dataset](https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce)
(CC BY-NC-SA 4.0; cite a fonte no README).

Tabelas usadas:

| Arquivo | Colunas relevantes |
|---|---|
| `olist_orders_dataset.csv` | `order_id`, `order_status`, `order_purchase_timestamp` |
| `olist_order_items_dataset.csv` | `order_id`, `price`, `freight_value` |
| `olist_order_payments_dataset.csv` | `order_id`, `payment_value` (para conferência) |

**Definição de receita (decisão a documentar no README):**

- Receita bruta = soma de `price + freight_value` dos itens.
- Data de competência = `order_purchase_timestamp` (data da compra).
- Excluir pedidos com `order_status` em `canceled` e `unavailable`.
- Conferir contra `payment_value` e explicar diferenças (parcelamento, vouchers).

**Recorte de período (hipótese a confirmar na exploração):** o início (set–dez/2016) é esparso e o fim
(set–out/2018) está truncado. O período útil esperado é **jan/2017 a ago/2018**. Mostrar o gráfico que
justifica o recorte já é um ponto de qualidade de dados no relato.

**Eventos:** Black Friday em 24/11/2017, com pico forte. Decida e documente se o evento entra como variável,
se é tratado à parte ou se só é discutido como limitação.

## 3. Formulação do problema

Para cada mês **M** e cada dia **d = 1…D(M)**:

- **Informação disponível:** receita diária de todo o histórico anterior a M e dos dias 1…d de M.
- **Alvo:** receita total do mês, **R(M)**.
- **Erro relativo:** `e(M, d) = (R̂(M, d) − R(M)) / R(M)`.

## 4. Métodos (do mais simples ao mais sofisticado)

| Código | Método | Ideia |
|---|---|---|
| **B0** | Run-rate linear | `acumulado × D / d`. É o baseline que todo mundo usa. |
| **B1** | Curva de acumulação | `f(d)` = fração média do mês realizada até o dia *d* nos meses anteriores; `R̂ = acumulado / f(d)`. É a lógica clássica de prévias. Variação: ajustar `f(d)` pelo dia da semana. |
| **M1** | Série diária (ETS / Holt-Winters) | Modelo com sazonalidade semanal (`statsmodels`, `seasonal_periods=7`) ajustado em todo o histórico até *d*; `R̂ = acumulado + previsão dos dias restantes`. |
| **M2** | LightGBM diário | Variáveis: dia da semana, dia do mês, feriados nacionais (biblioteca `holidays`), semana da Black Friday, defasagens de 7/14/28 dias e médias móveis. Previsão recursiva dos dias restantes. |
| **C** | Combinação | Média simples de B1 e M1. Costuma ganhar dos dois isolados; vale testar. |

**Intervalo de previsão (80%):** para cada *d*, use os quantis de 10% e 90% dos erros relativos de backtest
**dos meses anteriores** (nunca dos futuros) e aplique sobre a prévia. Depois, meça a **cobertura**: a fração de
meses em que o realizado caiu dentro do intervalo, que deveria ficar perto de 80%.

## 5. Backtesting

- **Janela expansiva:** cada mês de **jul/2017 a ago/2018** é previsto usando só o passado (≥ 6 meses de histórico).
  São cerca de 14 meses × ~30 dias ≈ 420 prévias por método.
- **Regra de ouro (com teste automatizado):** ao prever `(M, d)`, nenhum dado com data ≥ dia *d+1* de M pode ser
  usado, nem para treinar, nem para calcular `f(d)`, nem para os quantis do intervalo.
- **Métricas por dia do mês:**
  - MAPE (erro absoluto médio percentual) e **viés** (erro médio com sinal: a prévia tende a superestimar?);
  - WAPE agregado;
  - cobertura do intervalo de 80%.

**Figura principal do projeto:** erro absoluto médio (%) × dia do mês, uma linha por método.
É ela que sustenta a frase do resultado: *"a partir do dia X, a prévia erra menos de Y%"*.

**Tabela de apoio:** métricas nos dias 5, 10, 15, 20 e 25.

## 6. Estrutura do repositório

```
previa-receita/
├── README.md                 # o estudo de caso (ver seção 9)
├── pyproject.toml            # ou requirements.txt
├── data/
│   ├── README.md             # como baixar do Kaggle (dados NÃO versionados)
│   └── raw/                  # .gitignore
├── src/previa/
│   ├── data.py               # leitura, definição de receita, série diária
│   ├── baselines.py          # B0, B1
│   ├── models.py             # M1, M2, combinação
│   ├── intervals.py          # intervalos empíricos
│   ├── backtest.py           # loop (M, d) sem vazamento
│   └── metrics.py            # MAPE, viés, WAPE, cobertura
├── tests/
│   ├── test_metrics.py
│   └── test_no_leakage.py    # garante que nada após o dia d entra na prévia
├── notebooks/
│   ├── 01_exploracao.ipynb   # qualidade dos dados, recorte, sazonalidade
│   └── 02_resultados.ipynb   # figuras e tabelas finais
└── reports/figures/
```

Notebooks servem para a **narrativa**; a lógica fica em `src/`, testável. Essa separação já é um sinal de maturidade.

## 7. Etapas

Cada etapa termina com algo concreto. Se parar no meio, o que já foi feito continua apresentável.

### Etapa 1 — Dados e definição de receita
- [ ] Baixar a base e montar `data/README.md` com as instruções.
- [ ] Juntar pedidos e itens, aplicar a definição de receita e gerar a série diária.
- [ ] Checar qualidade: duplicidades, status, datas nulas, conferência com `payment_value`.
- [ ] Definir e justificar o recorte de período.
- **Entrega:** `notebooks/01_exploracao.ipynb` + `src/previa/data.py`.

### Etapa 2 — Entender a série
- [ ] Sazonalidade semanal, tendência e efeito da Black Friday.
- [ ] Curva de acumulação mensal: como a receita se distribui ao longo do mês.
- **Entrega:** 3 figuras (série diária, perfil por dia da semana, curva de acumulação).

### Etapa 3 — Baselines e backtesting
- [ ] Implementar B0 e B1.
- [ ] Implementar o loop de backtest e as métricas.
- [ ] **Escrever o teste de não vazamento antes de seguir.**
- **Entrega:** tabela de erro por dia do mês para B0 e B1.

### Etapa 4 — Modelos
- [ ] M1 (ETS), M2 (LightGBM) e a combinação.
- [ ] Comparar com os baselines. Se o modelo sofisticado não ganhar do B1, **isso é um resultado**:
      relate com honestidade, porque mostra maturidade.
- **Entrega:** figura principal (erro × dia do mês).

### Etapa 5 — Intervalos
- [ ] Intervalos empíricos de 80% e medição da cobertura.
- **Entrega:** figura de um mês exemplo com prévia diária e faixa de incerteza convergindo para o realizado.

### Etapa 6 — Relato e publicação
- [ ] README como estudo de caso (seção 9).
- [ ] Revisar se o projeto roda do zero seguindo só o README.
- [ ] Publicar no GitHub e atualizar o portfólio com `/atualizar`.
- **Entrega:** repositório público + projeto visível no site.

## 8. Definição de pronto

- [ ] `pytest` passa, incluindo o teste de não vazamento.
- [ ] Qualquer pessoa reproduz os resultados com: baixar dados → instalar dependências → rodar um comando.
- [ ] A figura principal e a tabela de métricas estão no README.
- [ ] As limitações estão escritas (seção 9).
- [ ] Nenhuma referência a dados ou processos internos da TIM.

## 9. Como escrever o README (estudo de caso)

1. **Contexto:** por que prévias de receita importam (planejamento, metas, antecipação de desvios). Sem citar empresa.
2. **Dados:** fonte, definição de receita, recorte e o porquê.
3. **Método:** os cinco métodos em uma frase cada e como funciona o backtesting.
4. **Resultados:** a figura principal, a tabela e a frase-resumo com números medidos.
5. **Limitações:** só ~20 meses de histórico; e-commerce não é telecom (sem base de assinantes, sem receita
   recorrente); sem variáveis de negócio como campanhas e preços.
6. **Próximos passos:** ler do data warehouse (projeto 2), prévia por categoria ou região, variáveis exógenas.
7. **Como rodar.**

## 10. O que vai para o portfólio

Quando terminar, o projeto entra em `personalProjects` assim (com os **seus** números medidos):

```js
{
  title: "Prévia de receita mensal com backtesting",
  year: "2027",
  visible: true,
  summary: "Estimativa diária do fechamento de receita do mês ...",
  results: [
    "WAPE de **x%** a partir do dia 10, contra **y%** do run-rate linear",
    "Intervalo de 80% com cobertura de **z%** no backtesting",
    "14 meses avaliados em backtesting com janela expansiva, sem vazamento de dados"
  ],
  metric: { value: "x%", label: "de erro da prévia no dia 10" },
  links: [{ label: "Código (GitHub)", url: "https://github.com/MatheusMosry/previa-receita" }]
}
```

Bibliotecas sugeridas: `pandas`, `numpy`, `statsmodels`, `lightgbm`, `holidays`, `matplotlib`, `pytest`.
