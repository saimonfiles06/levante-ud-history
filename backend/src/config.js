import path from 'node:path';

export const config = {
  port: Number(process.env.PORT ?? 3000),
  dataFile: path.resolve(process.env.DATA_FILE ?? '../data/wikidata.json'),
  wikidataEndpoint: 'https://query.wikidata.org/sparql',
  userAgent: 'levante-ud-history/1.0 (proyecto educativo)',
  downloadTimeoutMs: 60_000,
};