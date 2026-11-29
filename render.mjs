import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME_PATH = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlPath = resolve('broadsheet.html');
const outPath = resolve('entry.png');
const htmlUrl = pathToFileURL(htmlPath).href;

execFileSync(
  CHROME_PATH,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--window-size=1024,1024',
    `--screenshot=${outPath}`,
    htmlUrl,
  ],
  { stdio: 'inherit' },
);

const { size } = statSync(outPath);
console.log(`Rendered ${outPath} (${size.toLocaleString('en-US')} bytes)`);
if (size > 1048576) {
  console.error(`ERROR: entry.png exceeds 1 MiB (${size} bytes)`);
  process.exit(1);
}
