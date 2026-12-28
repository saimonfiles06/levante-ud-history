import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';
import { SPARQL_QUERY } from './wikidataQuery.js';

export class DownloadError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = 'DownloadError';
  }
}

/** Descarga el JSON de Wikidata y lo guarda en local. Devuelve { file, rows }. */
export async function downloadDataset() {
  let response;

  // try/catch 1: red, timeout y respuesta HTTP
  try {
    const url = `${config.wikidataEndpoint}?format=json&query=${encodeURIComponent(SPARQL_QUERY)}`;
    response = await fetch(url, {
      headers: {
        Accept: 'application/sparql-results+json',
        'User-Agent': config.userAgent,
      },
      signal: AbortSignal.timeout(config.downloadTimeoutMs),
    });
    if (!response.ok) {
      throw new Error(`Wikidata respondió HTTP ${response.status}`);
    }
  } catch (err) {
    throw new DownloadError(`No se pudo descargar el JSON: ${err.message}`, { cause: err });
  }

  // try/catch 2: comprobar que el cuerpo es JSON con la estructura esperada
  let body;
  let rows;
  try {
    body = await response.text();
    const bindings = JSON.parse(body)?.results?.bindings;
    if (!Array.isArray(bindings)) {
      throw new Error('falta results.bindings');
    }
    rows = bindings.length;
  } catch (err) {
    throw new DownloadError(`La respuesta no es un JSON válido: ${err.message}`, { cause: err });
  }

  // try/catch 3: escritura en disco
  try {
    await fs.mkdir(path.dirname(config.dataFile), { recursive: true });
    await fs.writeFile(config.dataFile, body, 'utf8');
  } catch (err) {
    throw new DownloadError(`No se pudo guardar ${config.dataFile}: ${err.message}`, { cause: err });
  }

  return { file: config.dataFile, rows };
}