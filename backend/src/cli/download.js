import { downloadDataset } from '../business/downloadService.js';

try {
  const { file, rows } = await downloadDataset();
  console.log(`JSON guardado en ${file} (${rows} filas)`);
} catch (err) {
  console.error(`[${err.name}] ${err.message}`);
  process.exitCode = 1;
}