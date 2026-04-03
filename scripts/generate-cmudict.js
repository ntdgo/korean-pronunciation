#!/usr/bin/env node
/**
 * Download and process CMU Pronouncing Dictionary into JSON.
 * Output: src/data/cmudict.json
 */
const https = require('https');
const fs = require('fs');
const path = require('path');

const URL = 'https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict';
const OUTPUT = path.join(__dirname, '..', 'src', 'data', 'cmudict.json');

function download(url) {
  return new Promise((resolve, reject) => {
    const doRequest = (url) => {
      https.get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          doRequest(res.headers.location);
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode}`));
          return;
        }
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve(data));
        res.on('error', reject);
      }).on('error', reject);
    };
    doRequest(url);
  });
}

async function main() {
  console.log('Downloading CMU dictionary...');
  const raw = await download(URL);

  const dict = {};
  for (const line of raw.split('\n')) {
    if (!line.trim() || line.startsWith(';;;')) continue;

    const parts = line.trim().split(/\s+/);
    let word = parts[0].toLowerCase();
    const phonemes = parts.slice(1);

    // Skip alternate pronunciations (word(2), word(3), etc.)
    if (word.includes('(')) continue;

    dict[word] = phonemes;
  }

  console.log(`Processed ${Object.keys(dict).length} words`);
  fs.writeFileSync(OUTPUT, JSON.stringify(dict));
  console.log(`Written to ${OUTPUT}`);
}

main().catch(console.error);
