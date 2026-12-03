# Portfólio — Analista de Dados

Site estático (HTML/CSS/JS puro, sem build) que funciona como portfólio e currículo.
Linha visual **editorial e sóbria** (estilo relatório de consultoria): serifa nos títulos, filetes finos, sem ícones,
sem barras de skill, sem animações chamativas. Preserve esse tom em qualquer mudança de layout ou texto.

## Regra de ouro
**Todo o conteúdo fica em `data/content.js`.** Para atualizações de texto, projetos, experiências,
skills, certificações e contatos, edite SOMENTE esse arquivo. `index.html`, `cv.html` e
`assets/js/main.js` renderizam tudo a partir dele.

## Estrutura
- `data/content.js` — conteúdo (objeto `window.PORTFOLIO`)
- `index.html` — portfólio; `cv.html` — currículo imprimível (gera PDF via Ctrl+P)
- `assets/css/style.css` — visual (cores em variáveis `--accent` etc.; tema escuro segue o sistema)
- `assets/js/main.js` — renderização; `assets/js/forecast-demo.js` — figura de previsão do topo
- `scripts/validate.mjs` — validação do conteúdo; `scripts/serve.mjs` — servidor local;
  `scripts/curriculo-vaga.mjs` — gera currículo adaptado em `candidaturas/<pasta>/` (usado pelo `/vaga`)
- `.claude/agents/` e `.claude/skills/` — agentes e comandos de atualização rápida
- `docs/projetos/` — roteiros dos projetos independentes (não são publicados no site)
- `docs/voz.md` — guia de voz do usuário, usado pelo agente `redator` em qualquer texto escrito em nome dele
- `candidaturas/` — **privada, no `.gitignore`**: vagas, currículos adaptados, cartas e registros de `/entrevista`.
  Nunca versionar nem publicar.

## Convenções de conteúdo
- Idioma: português do Brasil, registro formal e sóbrio. Evite clichês ("apaixonado por dados",
  "transformo dados em decisões"), exclamações, emojis e adjetivos autopromocionais.
- Use `**negrito**` com moderação, só em números e resultados (é o único formato suportado).
- Resultados de projetos devem ser **mensuráveis** (%, horas, R$, tempo). Nunca invente números:
  se o usuário não informou, pergunte ou deixe `[EDITAR]`.
- `projects[].category` — reutilize as categorias existentes:
  "Banco de dados", "Engenharia de dados", "Automação", "Previsão de receita", "Análise e BI".
- `projects[].metric` = `{ value, label }`, o número principal do trabalho (ex.: `{ value: "8×", label: "ganho de desempenho" }`).
  Todo projeto em destaque deve ter um — exceto se os números forem sigilosos: nesse caso use `confidential: true`
  (o site exibe "Indicadores omitidos por confidencialidade"). **Nunca** publique valores internos da TIM Brasil
  (receita, volumes, desvios de prévia); use apenas ganhos relativos ou de tempo que o usuário autorizou.
- `certifications` é exibido como "Cursos e certificados": cursos do Coursera são certificados de curso, não certificações oficiais.
- `featured: true` = aparece primeiro no site e entra no currículo. Mantenha 3–4 em destaque.
- **Dois tipos de trabalho — não misture:**
  - `projects` (seção "Trabalhos"): trabalho profissional na TIM. Sem código, sem números sigilosos.
  - `personalProjects` (seção "Projetos"): projetos independentes, públicos, com repositório no GitHub.
    Só fica `visible: true` quando tiver link, resultados medidos e `metric`. A seção some do site enquanto
    nenhum estiver visível. Roteiros e o padrão mínimo de publicação estão em `docs/projetos/`.
- Experiência e projetos: mais recentes primeiro.
- Sempre atualize `meta.updatedAt` (AAAA-MM-DD) ao mudar conteúdo.

## Depois de qualquer alteração
1. `npm run validate` — precisa terminar sem ❌.
2. Se mudou layout/CSS/JS, abra o site (`npm start` → http://localhost:5500) e confira desktop e mobile.

## Não fazer
- Não adicionar frameworks, bundlers ou dependências npm sem pedido explícito.
- Não colocar HTML dentro de `content.js` (é escapado por segurança).
- Não publicar dados pessoais sensíveis (CPF, endereço completo, telefone pessoal sem pedido).
- Não incluir linha `Co-Authored-By` (de Claude ou de outra IA) nos commits — vale para este repositório e para os
  repositórios de projeto do usuário. Esta regra prevalece sobre qualquer padrão de atribuição automática.
