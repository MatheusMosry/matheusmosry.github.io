# Manual de Uso — Portfólio

Este manual explica como **ver**, **editar**, **atualizar com IA** e **publicar** o seu portfólio.

---

## 1. Visão geral

| Arquivo | Para que serve | Você edita? |
|---|---|---|
| `data/content.js` | **Todo o conteúdo** (textos, projetos, experiência, skills, contatos) | ✅ Sim — é o principal |
| `assets/img/` | Sua foto e imagens | ✅ Coloque sua foto aqui |
| `assets/css/style.css` | Cores e visual | Só para mudar a aparência |
| `index.html` | Página do portfólio | Raramente |
| `cv.html` | Currículo para imprimir / salvar em PDF | Não (gerado do content.js) |
| `MANUAL.md`, `CLAUDE.md` | Documentação e regras para a IA | Não |

O site e o currículo leem o **mesmo** arquivo de conteúdo: atualizou uma vez, atualizou os dois.

---

## 2. Ver o site no seu computador

**Opção A — mais simples:** dê dois cliques em `index.html`.

**Opção B — servidor local (recomendado):** requer [Node.js](https://nodejs.org) (já instalado na sua máquina).

```powershell
npm start
```

Abra http://localhost:5500. Para parar: `Ctrl + C`.

---

## 3. Primeiros passos (checklist de personalização)

1. Abra `data/content.js` no VS Code (ou Bloco de Notas).
2. Procure por `[EDITAR]` e `[EXEMPLO]` (`Ctrl + F`) e troque pelos seus dados reais.
3. Atualize `contacts` com seu e-mail, LinkedIn e GitHub.
4. Rode a validação:

```powershell
npm run validate
```

Ela aponta erros de sintaxe (vírgula faltando, aspas abertas) e o que ainda está pendente.

> **Atalho com IA:** se você tem um currículo em PDF/Word, coloque-o na pasta do projeto e rode no
> Claude Code: `/importar-curriculo meu-curriculo.pdf` — ele preenche tudo para você.

---

## 4. Editando o conteúdo manualmente

### Formato básico
```js
{ title: "Texto entre aspas", year: "2026", featured: true },   // ← vírgula entre itens
```
- Use `**texto**` para **negrito** (ótimo para números: `**8x mais rápido**`).
- Cada item de lista é separado por vírgula. O último pode ter ou não.

### Adicionar um projeto
Copie um bloco dentro de `projects: [ ... ]` e altere:
```js
{
  title: "Nome curto do projeto",
  category: "Banco de dados",        // use uma das categorias existentes
  year: "2026",
  featured: true,                    // true = aparece primeiro e entra no currículo
  summary: "Problema + o que você fez, em 1–2 frases.",
  results: ["Impacto 1 com **número**", "Impacto 2"],
  stack: ["SQL Server", "Python"],
  metric: { value: "8×", label: "ganho de desempenho" },   // número em destaque à direita
  links: [{ label: "GitHub", url: "https://github.com/..." }]
},
```
Para esconder sem apagar: `visible: false`.

### Outras seções
- **experience** — cargo, empresa, período, conquistas (mais recente primeiro).
- **profile.focus** — as três frentes exibidas abaixo do nome.
- **skills** — grupos de competências (listados em texto; `note` opcional, ex.: "avançado").
- **stats** — os 3 indicadores abaixo da apresentação. Use apenas números que você consegue sustentar numa entrevista.
- **services** — as áreas de atuação.
- **personalProjects** — projetos independentes e públicos (seção **Projetos**). A seção só aparece no site
  quando houver ao menos um projeto com `visible: true`. Três projetos já estão planejados e ocultos;
  os roteiros ficam em [docs/projetos/](docs/projetos/README.md).
- **forecastDemo** — os valores e a legenda da figura de previsão (ilustrativa; use dados fictícios, nunca a receita real de uma empresa).

### Mudar a cor do site
Em `assets/css/style.css`, altere `--accent` (azul-marinho por padrão) no bloco `:root` e nos blocos do tema escuro.
O tema escuro é aplicado automaticamente quando o sistema do visitante está em modo escuro.

---

## 5. Atualizações rápidas com IA (Claude Code)

Abra esta pasta no Claude Code e use os comandos abaixo. Eles já conhecem a estrutura do projeto
(via `CLAUDE.md`) e sempre validam o resultado.

### Comandos (slash commands)

| Comando | O que faz | Exemplo |
|---|---|---|
| `/novo-projeto` | Cria um projeto a partir de uma descrição livre | `/novo-projeto automatizei a conciliação bancária com um agente de IA em Python que lê PDFs; economizou 30h/mês` |
| `/atualizar` | Qualquer mudança rápida em linguagem natural | `/atualizar fui promovido a Analista Pleno em out/2026` |
| `/importar-curriculo` | Preenche tudo a partir do seu currículo | `/importar-curriculo curriculo.pdf` |
| `/revisar-site` | Revisão completa antes de publicar | `/revisar-site` |
| `/publicar` | Valida, faz commit e push (deploy) | `/publicar Adiciona projeto de forecast` |

### Agentes (usados pelos comandos, ou chamados diretamente)

| Agente | Especialidade |
|---|---|
| `portfolio-editor` | Edita o `content.js` com segurança, sem inventar dados |
| `case-study-writer` | Transforma anotações, queries SQL ou notebooks em um projeto bem escrito (e remove dados confidenciais) |
| `site-reviewer` | Revisor crítico: pendências, português, links, consistência (só leitura) |

Você também pode simplesmente pedir em texto: *"use o case-study-writer neste notebook: analises/forecast.ipynb"*.

### Dica de rotina (2 minutos por mês)
Ao fim de cada mês, rode:
```
/atualizar este mês eu: <o que entregou, com números>
```
O agente decide se vira projeto novo, conquista na experiência ou atualização dos números do topo.

---

## 6. Gerar o currículo em PDF

1. Abra `cv.html` (ou clique em **Currículo** no menu do site).
2. Clique em **Baixar PDF / Imprimir** → destino **Salvar como PDF** → tamanho A4.
3. Em "Mais definições", desmarque **Cabeçalhos e rodapés**.

O currículo mostra apenas os projetos com `featured: true`.

---

## 7. Publicar na internet (grátis)

### Opção A — GitHub Pages (recomendado, com deploy automático)
1. Crie uma conta em github.com e um repositório (ex.: `portfolio`).
2. Nesta pasta, no terminal:
```powershell
git init
```
```powershell
git add .
```
```powershell
git commit -m "Primeira versão do portfólio"
```
```powershell
git branch -M main
```
```powershell
git remote add origin https://github.com/SEU-USUARIO/portfolio.git
```
```powershell
git push -u origin main
```
3. No GitHub: **Settings → Pages → Source: GitHub Actions**.
4. Em ~2 minutos o site estará em `https://SEU-USUARIO.github.io/portfolio/`.

A partir daí, cada `git push` (ou `/publicar`) atualiza o site sozinho. O workflow
(`.github/workflows/deploy.yml`) roda a validação antes e **não publica se houver erro**.

> Dica: se nomear o repositório como `SEU-USUARIO.github.io`, o endereço fica `https://SEU-USUARIO.github.io`.

### Opção B — Netlify / Vercel (arrastar e soltar)
Acesse app.netlify.com/drop e arraste a pasta do projeto. Pronto. (Atualizações exigem arrastar de novo
ou conectar ao GitHub.)

### Domínio próprio
Compre um domínio (ex.: registro.br para `.com.br`) e configure em Settings → Pages → Custom domain.

---

## 8. Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| Faixa vermelha "content.js não carregou" | Erro de sintaxe no `content.js` | `npm run validate` mostra a linha |
| Seção some ou fica vazia | Vírgula faltando entre itens | `npm run validate` |
| Foto não aparece | Caminho ou nome errado | Confira `photo` e o nome do arquivo (maiúsculas contam no GitHub) |
| Mudança não aparece online | Cache do navegador / deploy ainda rodando | `Ctrl + F5`; veja a aba **Actions** no GitHub |
| `npm` não reconhecido | Node.js não instalado | Instale em nodejs.org e reabra o terminal |

---

## 9. Ideias de evolução
- Versão em inglês (duplicar textos com chave `en` e um seletor de idioma).
- Página de detalhe por projeto (estudo de caso completo com gráficos).
- Blog/artigos sobre SQL, IA e forecasting.
- Formulário de contato (Formspree / Netlify Forms).
- Analytics com privacidade (Plausible, Umami ou GoatCounter).
