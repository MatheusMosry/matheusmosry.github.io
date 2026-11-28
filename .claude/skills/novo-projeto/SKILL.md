---
name: novo-projeto
description: Adiciona um novo projeto ao portfólio a partir de uma descrição livre. Uso — /novo-projeto <descrição do que você fez, tecnologias e resultados>
---

Adicione um novo projeto ao portfólio com base em: $ARGUMENTS

0. Identifique o tipo: trabalho profissional (TIM) → `projects`; projeto independente e público (tem ou terá
   repositório) → `personalProjects`. Se não estiver claro, pergunte. Para projetos independentes, confira o
   padrão mínimo em `docs/projetos/README.md` antes de marcar `visible: true`.
1. Delegue ao agente `case-study-writer` para estruturar o projeto (título, resumo, resultados, stack, categoria).
2. Se faltarem métricas de resultado, pergunte ao usuário UMA vez, de forma objetiva, antes de inserir.
   Se o usuário pediu para aplicar direto, insira com `[EDITAR: métrica]`.
3. Insira em `projects` ou `personalProjects` de `data/content.js`, atualize `meta.updatedAt` e rode `npm run validate`.
4. Responda com o projeto como ficou e o que está pendente.
