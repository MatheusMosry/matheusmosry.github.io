---
name: revisar-site
description: Revisão completa do portfólio antes de publicar (pendências, português, links, consistência, layout). Uso — /revisar-site
---

Execute o agente `site-reviewer` e apresente o relatório priorizado (🔴 🟡 🟢).
Depois pergunte se o usuário quer que as correções 🔴 e 🟡 sejam aplicadas; se sim, aplique-as com o
agente `portfolio-editor` e rode `npm run validate` novamente.
