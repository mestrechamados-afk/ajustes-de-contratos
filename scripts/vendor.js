// Copia as bibliotecas de exportação (PDF/Excel) e a fonte para web/,
// para a calculadora funcionar sem internet. Rode depois de `npm install`:
//   npm run vendor
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const nm = p => path.join(raiz, 'node_modules', p);

const copias = [
  ['jspdf/dist/jspdf.umd.min.js', 'web/vendor/jspdf.umd.min.js'],
  ['jspdf-autotable/dist/jspdf.plugin.autotable.min.js', 'web/vendor/jspdf.plugin.autotable.min.js'],
  ['xlsx/dist/xlsx.full.min.js', 'web/vendor/xlsx.full.min.js']
];
for (const peso of [400, 500, 600, 700, 800]) {
  const arq = `hanken-grotesk-latin-${peso}-normal.woff2`;
  copias.push([`@fontsource/hanken-grotesk/files/${arq}`, `web/fonts/${arq}`]);
}

for (const [de, para] of copias) {
  const origem = nm(de);
  const destino = path.join(raiz, para);
  if (!fs.existsSync(origem)) {
    console.error(`Não encontrado: ${de}. Rode "npm install" antes.`);
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.copyFileSync(origem, destino);
  console.log(`ok  ${para}`);
}
