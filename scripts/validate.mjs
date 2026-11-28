// Valida data/content.js: sintaxe, campos obrigatórios e pendências [EDITAR].
// Uso: npm run validate   (ou: node scripts/validate.mjs)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'data', 'content.js');
const src = readFileSync(file, 'utf8');

const errors = [], warnings = [];
const sandbox = { window: {} };
try {
  vm.runInNewContext(src, sandbox, { filename: 'data/content.js' });
} catch (e) {
  console.error('❌ Erro de sintaxe em data/content.js:\n   ' + e.message);
  console.error('   Dica: confira vírgulas entre itens e aspas fechadas.');
  process.exit(1);
}
const D = sandbox.window.PORTFOLIO;
if (!D) { console.error('❌ window.PORTFOLIO não foi definido.'); process.exit(1); }

const req = (obj, keys, where) => keys.forEach(k => {
  if (obj == null || obj[k] == null || obj[k] === '') errors.push(`${where}: campo "${k}" é obrigatório`);
});

req(D, ['profile', 'projects', 'experience', 'skills', 'contacts'], 'raiz');
req(D.profile, ['name', 'role', 'headline'], 'profile');
if (D.profile?.focus && !Array.isArray(D.profile.focus)) errors.push('profile.focus deve ser uma lista');
if (!Array.isArray(D.profile?.about)) errors.push('profile.about deve ser uma lista de parágrafos');
if (!/^\d{4}-\d{2}-\d{2}$/.test(D.meta?.updatedAt || '')) warnings.push('meta.updatedAt deveria estar no formato AAAA-MM-DD');

(D.services || []).forEach((s, i) => {
  req(s, ['title', 'description'], `services[${i}]`);
});
(D.projects || []).forEach((p, i) => {
  req(p, ['title', 'category', 'summary'], `projects[${i}]`);
  ['results', 'stack', 'links'].forEach(k => { if (p[k] && !Array.isArray(p[k])) errors.push(`projects[${i}].${k} deve ser lista`); });
  (p.links || []).forEach((l, j) => req(l, ['label', 'url'], `projects[${i}].links[${j}]`));
  if (p.metric && (!p.metric.value || !p.metric.label)) errors.push(`projects[${i}].metric precisa de value e label`);
  if (p.featured && !p.metric && !p.confidential) warnings.push(`projects[${i}] está em destaque mas não tem metric (número principal) — ou marque confidential: true`);
});
if (D.personalProjects && !Array.isArray(D.personalProjects)) errors.push('personalProjects deve ser uma lista');
(D.personalProjects || []).forEach((p, i) => {
  const w = `personalProjects[${i}]`;
  req(p, ['title', 'summary'], w);
  ['results', 'stack', 'links'].forEach(k => { if (p[k] && !Array.isArray(p[k])) errors.push(`${w}.${k} deve ser lista`); });
  (p.links || []).forEach((l, j) => req(l, ['label', 'url'], `${w}.links[${j}]`));
  if (p.metric && (!p.metric.value || !p.metric.label)) errors.push(`${w}.metric precisa de value e label`);
  if (p.visible !== false) {
    // Projeto publicado precisa ser verificável: código público e resultado medido
    if (!(p.links || []).length) warnings.push(`${w} está visível mas não tem link (ex.: repositório no GitHub)`);
    if (!(p.results || []).length) warnings.push(`${w} está visível mas não tem resultados`);
    if (!p.metric) warnings.push(`${w} está visível mas não tem metric (número principal)`);
  }
});
(D.experience || []).forEach((x, i) => req(x, ['role', 'company', 'period'], `experience[${i}]`));
(D.education || []).forEach((x, i) => req(x, ['course', 'institution'], `education[${i}]`));
(D.skills || []).forEach((g, i) => {
  req(g, ['group'], `skills[${i}]`);
  (g.items || []).forEach((s, j) => {
    req(s, ['name'], `skills[${i}].items[${j}]`);
  });
});
(D.contacts || []).forEach((c, i) => {
  req(c, ['label', 'url'], `contacts[${i}]`);
  if (/exemplo\.com|seu-perfil|seu-usuario/.test(c.url)) warnings.push(`contacts[${i}] ainda usa link de exemplo: ${c.url}`);
});
const fd = D.forecastDemo;
if (fd && (!Array.isArray(fd.actual) || fd.actual.some(v => typeof v !== 'number'))) errors.push('forecastDemo.actual deve ser lista de números');

const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, ''); // ignora comentários
const pend = (code.match(/\[(EDITAR|EXEMPLO)[^\]]*\]/g) || []).length;
if (pend) warnings.push(`${pend} marcação(ões) [EDITAR]/[EXEMPLO] ainda no conteúdo — substitua antes de publicar`);

warnings.forEach(w => console.log('⚠️  ' + w));
errors.forEach(e => console.log('❌ ' + e));
console.log(errors.length
  ? `\n${errors.length} erro(s). Corrija antes de publicar.`
  : `\n✅ content.js válido — ${D.projects.length} projeto(s), ${D.experience.length} experiência(s), ${warnings.length} aviso(s).`);
process.exit(errors.length ? 1 : 0);
