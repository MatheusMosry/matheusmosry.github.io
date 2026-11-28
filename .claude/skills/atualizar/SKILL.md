---
name: atualizar
description: Atualização rápida de qualquer parte do portfólio em linguagem natural (experiência, skills, certificação, contato, sobre, números do topo). Uso — /atualizar <o que mudou>
---

Pedido de atualização: $ARGUMENTS

Use o agente `portfolio-editor` para aplicar a mudança em `data/content.js`.
Exemplos do que pode chegar:
- "entrei na empresa X como Analista de Dados Pleno em março/2026" → nova entrada no topo de `experience`
  e encerra o período da anterior.
- "tirei a certificação DP-900 da Microsoft" → `certifications`.
- "aprendi dbt" → adiciona em `skills` no grupo adequado.
- "agora economizo 60h/mês com automações" → `stats`.

Ao final: `npm run validate` e um resumo curto do que mudou.
