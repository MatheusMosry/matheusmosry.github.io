---
name: importar-curriculo
description: Preenche o portfólio a partir de um currículo existente (PDF, DOCX ou texto colado) ou de um perfil do LinkedIn exportado. Uso — /importar-curriculo <caminho do arquivo ou texto>
---

Fonte: $ARGUMENTS

1. Leia o currículo (arquivo no projeto ou texto colado). Para PDF/DOCX use a ferramenta de leitura disponível.
2. Extraia: nome, cargo, resumo, experiências (cargo, empresa, período, conquistas), formação,
   certificações, idiomas, skills e contatos profissionais.
3. Mostre ao usuário um resumo do que será substituído em `data/content.js` e peça confirmação
   (isso sobrescreve os exemplos atuais).
4. Com o OK, use o agente `portfolio-editor` para aplicar. Mantenha os projetos de exemplo só se o
   usuário pedir; caso contrário, transforme as principais conquistas em projetos com o `case-study-writer`.
5. Não publique telefone pessoal, CPF ou endereço completo.
6. Rode `npm run validate` e liste os `[EDITAR]` restantes.
