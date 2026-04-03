#!/usr/bin/env node
/**
 * Convert data files into inline TypeScript modules.
 * This eliminates fs/path dependencies so the package works in browsers.
 */
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'src', 'data');
const outDir = path.join(__dirname, '..', 'src');

// 1. table.csv → tableData.ts
const tableCsv = fs.readFileSync(path.join(dataDir, 'table.csv'), 'utf8');
fs.writeFileSync(
  path.join(outDir, 'tableData.ts'),
  `// Auto-generated from table.csv - do not edit\nexport const TABLE_CSV = ${JSON.stringify(tableCsv)};\n`
);
console.log('Generated tableData.ts');

// 2. rules.txt → rulesData.ts
const rulesTxt = fs.readFileSync(path.join(dataDir, 'rules.txt'), 'utf8');
fs.writeFileSync(
  path.join(outDir, 'rulesData.ts'),
  `// Auto-generated from rules.txt - do not edit\nexport const RULES_TXT = ${JSON.stringify(rulesTxt)};\n`
);
console.log('Generated rulesData.ts');

// 3. idioms.txt → idiomsData.ts
const idiomsTxt = fs.readFileSync(path.join(dataDir, 'idioms.txt'), 'utf8');
fs.writeFileSync(
  path.join(outDir, 'idiomsData.ts'),
  `// Auto-generated from idioms.txt - do not edit\nexport const IDIOMS_TXT = ${JSON.stringify(idiomsTxt)};\n`
);
console.log('Generated idiomsData.ts');

// 4. cmudict.json → cmudictData.ts
const cmudictJson = fs.readFileSync(path.join(dataDir, 'cmudict.json'), 'utf8');
fs.writeFileSync(
  path.join(outDir, 'cmudictData.ts'),
  `// Auto-generated from cmudict.json - do not edit\nexport const CMUDICT: Record<string, string[]> = ${cmudictJson};\n`
);
console.log('Generated cmudictData.ts');
