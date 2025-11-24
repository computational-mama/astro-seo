import fs from 'fs';
import path from 'path';

export interface Benchmark {
  model: string;
  wer: string;
}

export interface Language {
  slug: string;
  language: string;
  language_native: string;
  flag: string;
  region: string;
  speakers: string;
  accuracy: string;
  latency: string;
  wer: string;
  asr_model: string;
  llm_model: string;
  tts_model: string;
  partner_1: string;
  partner_2: string;
  embed_url: string;
  clone_bot_url: string;
  eval_dataset: string;
  related_languages: string;
  benchmark_models: string;
  benchmarks: Benchmark[];
  related: string[];
}

export function loadLanguages(): Language[] {
  const csvPath = path.join(process.cwd(), 'src', 'languages.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.trim().split('\n');
  const headers = lines[0].split(',');

  return lines.slice(1).map(line => {
    // Handle CSV with quoted fields containing commas
    const values: string[] = [];
    let current = '';
    let inQuotes = false;

    for (const char of line) {
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current);

    const row: any = {};
    headers.forEach((header, i) => {
      row[header] = values[i] || '';
    });

    // Parse benchmarks
    const benchmarks: Benchmark[] = [];
    if (row.benchmark_models) {
      row.benchmark_models.split(';').forEach((item: string) => {
        if (item.includes(':')) {
          const [model, wer] = item.split(':');
          benchmarks.push({ model, wer });
        }
      });
    }
    row.benchmarks = benchmarks;

    // Parse related languages
    row.related = row.related_languages ? row.related_languages.split(';') : [];

    return row as Language;
  });
}

export function getLanguageBySlug(slug: string): Language | undefined {
  const languages = loadLanguages();
  return languages.find(lang => lang.slug === slug);
}

export function getLanguagesByRegion(): Record<string, Language[]> {
  const languages = loadLanguages();
  const regions: Record<string, Language[]> = {};

  languages.forEach(lang => {
    if (!regions[lang.region]) {
      regions[lang.region] = [];
    }
    regions[lang.region].push(lang);
  });

  return regions;
}
