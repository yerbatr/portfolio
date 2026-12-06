import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const fallbackConfig = readFileSync(
  join(process.cwd(), 'public', '.htaccess'),
  'utf8',
);

describe('InfinityFree static route fallback', () => {
  it('serves existing files and directories directly, then falls back to index.html', () => {
    expect(fallbackConfig).toMatch(/RewriteCond\s+%\{REQUEST_FILENAME\}\s+-f\s+\[OR\]/i);
    expect(fallbackConfig).toMatch(/RewriteCond\s+%\{REQUEST_FILENAME\}\s+-d/i);
    expect(fallbackConfig).toMatch(/RewriteRule\s+\^\s+index\.html\s+\[L\]/i);
  });
});
