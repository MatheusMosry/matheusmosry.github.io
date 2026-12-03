---
name: publicar
description: Valida e publica o portfólio (commit + push para o GitHub, que atualiza matheusmosry.github.io) e confere se o site atualizou. Uso — /publicar <mensagem opcional>
---

1. Rode `npm run validate`. Se houver ❌, pare e mostre os erros.
2. Se houver avisos de `[EDITAR]`/`[EXEMPLO]`, mostre e pergunte se quer publicar mesmo assim.
3. Mostre `git status` e um resumo das mudanças. Confira que nada de `candidaturas/` aparece (deve estar ignorado).
4. Confirme com o usuário antes de commitar e fazer push (é uma ação pública), a menos que ele já tenha dito
   para publicar nesta mesma conversa, para estas mesmas mudanças.
5. Commit com mensagem em PT-BR (use "$ARGUMENTS" se informado; senão, descreva a mudança, ex.: "Adiciona projeto de
   previsão de receita"). **Sem linha `Co-Authored-By`** (regra do CLAUDE.md). Depois, `git push`.
6. Acompanhe: o workflow "Validar e publicar" valida o conteúdo e o GitHub Pages publica em 1–2 minutos.
   Depois disso, confirme que `https://matheusmosry.github.io/data/content.js` já traz o novo `updatedAt`
   (o cache pode levar alguns minutos) e informe o resultado.

Se o projeto não for um repositório Git, explique os passos do MANUAL.md (seção "Publicar") em vez de improvisar.
