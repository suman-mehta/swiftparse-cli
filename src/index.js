#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { stdin, stdout, exit, argv } from 'node:process';
import { get } from 'node:https';
import { URL } from 'node:url';

async function parseJson(filePath) {
  const data = await readFile(filePath, 'utf8');
  const obj = JSON.parse(data);
  stdout.write(JSON.stringify(obj, null, 2));
}

async function scrape(urlString) {
  const url = new URL(urlString);
  await new Promise((resolve, reject) => {
    get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Request Failed. Status Code: ${res.statusCode}`));
        return;
      }
      pipeline(res, stdout).then(resolve).catch(reject);
    }).on('error', reject);
  });
}

async function main() {
  const [command, target] = argv.slice(2);
  if (command === 'parse-json' && target) {
    await parseJson(target);
  } else if (command === 'scrape' && target) {
    await scrape(target);
  } else {
    stdout.write('Usage:
  swiftparse parse-json <file>
  swiftparse scrape <url>
');
    exit(1);
  }
  exit(0);
}

main().catch((err) => {
  console.error(err);
  exit(1);
});