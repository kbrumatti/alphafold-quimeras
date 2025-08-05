import { chromium } from 'playwright';
import fs from 'fs';

const fasta = fs.readFileSync('quimeras.fasta', 'utf8');
const entries = fasta.split('>').filter(e => e.trim().length > 0);

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

const alphafoldUrl = 'https://your-alphafold-server-url.com'; // Substituir pela URL correta

const run = async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(alphafoldUrl);

  // TODO: Login via Google, se necessário
  for (const entry of entries) {
    const lines = entry.trim().split('\n');
    const name = lines[0].trim().replace(/[^\w\-]/g, '');
    const sequence = lines.slice(1).join('').trim();

    console.log(`🧬 Submetendo: ${name}`);

    await page.click('textarea#sequence_input');
    await page.fill('textarea#sequence_input', sequence);

    await page.click('text=Continue and preview job');
    await page.fill('input#job_name', name);
    await page.click('text=Confirm and submit job');

    await delay(15000);
  }

  await browser.close();
};

run();
