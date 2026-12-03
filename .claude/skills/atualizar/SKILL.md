---
name: atualizar
description: Atualiza o portfólio conversando em linguagem natural e, no fim, oferece publicar. Experiência, projetos, competências, certificações, contatos, textos e números. Uso — /atualizar <o que mudou>
---

Pedido de atualização: $ARGUMENTS

## 1. Aplicar
Use o agente `portfolio-editor` para aplicar a mudança em `data/content.js`.
Se a mudança envolve **texto corrido** (Perfil, apresentação, resumo do currículo, descrição de trabalho), peça ao
agente `redator` para escrever ou polir o texto antes de aplicar.

Exemplos do que pode chegar:
- "entrei na empresa X como Analista de Dados Pleno em março/2027" → nova entrada no topo de `experience`
  e encerra o período da anterior.
- "tirei a certificação Google Cloud Professional Data Engineer" → `certifications`.
- "aprendi dbt" → adiciona em `skills` no grupo adequado.
- "concluí o projeto de prévia de receita: …" → `personalProjects`, seguindo `docs/projetos/README.md`.
- "este mês eu: …" → o agente decide se vira trabalho novo, destaque na experiência ou atualização de indicador.

Se faltar informação essencial (data, número, link), pergunte uma vez, de forma objetiva.

## 2. Conferir
- `npm run validate` precisa terminar sem ❌.
- Mostre um resumo curto: o que mudou, em qual seção, e o que ficou pendente.
- Se o servidor local estiver rodando, indique http://localhost:5500 para conferir; senão, `npm start`.

## 3. Oferecer publicação
Pergunte: **"Publico agora?"**. Se a resposta for sim, siga o comando `/publicar`. Se não, lembre que as mudanças
ficam salvas localmente e podem ser publicadas depois com `/publicar`.
