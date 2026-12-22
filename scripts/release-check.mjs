import nextEnv from '@next/env';

// Same .env files and precedence as `next build`.
nextEnv.loadEnvConfig(process.cwd(), false);
const {releaseBlockers} = await import('../src/lib/readiness.ts');
if (releaseBlockers.length) {
  console.error('NOT APPROVED FOR PUBLIC LAUNCH:\n' + releaseBlockers.map(x => ' - ' + x).join('\n'));
  process.exit(1);
}
console.log('Configuration check passed. Independently confirm destination HTTP, legal approval, browser/hosting before publication.');
