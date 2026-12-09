import { createServer } from 'vite';

const vite = await createServer({
  configFile: 'vite.config.ts',
  appType: 'custom',
  server: { middlewareMode: true },
  logLevel: 'error',
});

try {
  const [{ site }, { ads }, { emailJs }] = await Promise.all([
    vite.ssrLoadModule('/src/config/site.ts'),
    vite.ssrLoadModule('/src/config/ads.ts'),
    vite.ssrLoadModule('/src/config/emailjs.ts'),
  ]);
  const checks = [
    ['site.url', site.url],
    ['ownerName', site.ownerName],
    ['supportEmail', site.supportEmail],
    ['authorName', site.authorName],
    ['legalReviewed', site.legalReviewed === true ? 'true' : ''],
    ['ads.publisherId', ads.publisherId],
    ['EmailJS serviceId', emailJs.serviceId],
    ['EmailJS templateId', emailJs.templateId],
    ['EmailJS publicKey', emailJs.publicKey],
  ];
  let missing = false;

  console.info('Production launch configuration:');
  for (const [label, value] of checks) {
    const configured = typeof value === 'string' ? value.trim().length > 0 : Boolean(value);
    console.info(`${configured ? '[x]' : '[ ]'} ${label}${configured ? '' : ' — required'}`);
    if (!configured) missing = true;
  }

  if (missing) {
    console.error('Complete the missing production values before launch.');
    process.exitCode = 1;
  } else {
    console.info('All checked launch values are configured.');
  }
} finally {
  await vite.close();
}
