// Gera um currículo adaptado para uma vaga, reaproveitando cv.html e data/content.js.
// Uso: node scripts/curriculo-vaga.mjs candidaturas/2026-12-02-empresa-cargo
//
// Cria na pasta:
//  - curriculo.html  → cópia do cv.html que carrega ../../data/content.js e, em seguida, ajustes.js
//  - ajustes.js      → (só se não existir) modelo para reordenar/reescrever o conteúdo para esta vaga
// Abra curriculo.html no navegador e use "Baixar PDF / Imprimir".
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve, relative, sep } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv[2];
if (!arg) {
  console.error('Uso: node scripts/curriculo-vaga.mjs candidaturas/<pasta-da-vaga>');
  process.exit(1);
}
const dir = resolve(root, arg);
const rel = relative(join(root, 'candidaturas'), dir);
if (rel.startsWith('..') || rel === '' || rel.includes(sep)) {
  console.error('A pasta precisa estar diretamente dentro de candidaturas/ (ex.: candidaturas/2026-12-02-empresa-cargo).');
  process.exit(1);
}
mkdirSync(dir, { recursive: true });

let html = readFileSync(join(root, 'cv.html'), 'utf8');
const swaps = [
  ['<script src="data/content.js"></script>', '<script src="../../data/content.js"></script>\n  <script src="ajustes.js"></script>'],
  ['href="assets/img/favicon.svg"', 'href="../../assets/img/favicon.svg"'],
  ['href="index.html"', 'href="../../index.html"'],
];
for (const [from, to] of swaps) {
  if (!html.includes(from)) {
    console.error(`cv.html mudou e o trecho esperado não foi encontrado: ${from}`);
    process.exit(1);
  }
  html = html.replace(from, to);
}
writeFileSync(join(dir, 'curriculo.html'), html);

const ajustes = join(dir, 'ajustes.js');
if (!existsSync(ajustes)) {
  writeFileSync(ajustes, `// Ajustes do currículo para esta vaga.
// Regra: só REORDENAR, SELECIONAR e REESCREVER fatos que já existem em data/content.js. Nunca acrescentar fatos.
(function (D) {
  // Resumo direcionado à vaga (3–4 linhas):
  // D.profile.cvSummary = "...";

  // Reordenar ou reescrever destaques da experiência mais recente, pondo primeiro o que a vaga pede:
  // D.experience[0].highlights = [ "...", "..." ];

  // Escolher quais trabalhos aparecem em "Trabalhos em destaque":
  // var escolhidos = ["Base de dados do portfólio Pós-Pago", "Migração do processamento analítico para o Google Cloud"];
  // D.projects.forEach(function (p) { p.featured = escolhidos.indexOf(p.title) !== -1; });

  // Reordenar grupos de competências (o mais relevante para a vaga primeiro):
  // D.skills = [D.skills[1], D.skills[0], D.skills[2]];
})(window.PORTFOLIO);
`);
}
console.log(`✅ ${relative(root, join(dir, 'curriculo.html'))} gerado.`);
console.log(`   Edite ${relative(root, ajustes)} e abra o curriculo.html no navegador para gerar o PDF.`);
