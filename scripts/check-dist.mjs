// Roda depois do build: o ebook pago nunca pode ir para dist/.
import { readdirSync } from 'node:fs';

const forbidden = /(\.pdf|\.map|\.env[^/\\]*|(^|[/\\])leitor\.html)$/i;
const found = readdirSync('dist', { recursive: true }).filter((file) => forbidden.test(file));

if (found.length) {
  console.error(`Build bloqueado, arquivos que nao podem ser publicados:\n${found.join('\n')}`);
  process.exit(1);
}
console.log('check-dist: nenhum arquivo proibido em dist/');
