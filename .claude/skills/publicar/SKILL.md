---
name: publicar
description: Valida e publica o portfólio (commit + push para o GitHub, que dispara o deploy no GitHub Pages). Uso — /publicar <mensagem opcional>
---

1. Rode `npm run validate`. Se houver ❌, pare e mostre os erros.
2. Se houver avisos de `[EDITAR]`/`[EXEMPLO]`, mostre e pergunte se quer publicar mesmo assim.
3. Mostre `git status` e um resumo das mudanças.
4. Confirme com o usuário antes de commitar e fazer push (é uma ação pública).
5. Commit com mensagem em PT-BR (use "$ARGUMENTS" se informado, senão descreva a mudança, ex.: "Adiciona projeto de previsão de receita") e `git push`.
6. Informe que o GitHub Actions publicará em 1–2 minutos e onde acompanhar (aba Actions do repositório).
Se o projeto ainda não for um repositório git, explique os passos do MANUAL.md (seção "Publicar") em vez de improvisar.
