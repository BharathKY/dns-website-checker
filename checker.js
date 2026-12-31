// DNS and website checker. Run: node checker.js google.com
const dns = require('dns').promises;

async function showRecords(domain, type) {
  try {
    const records = await dns.resolve(domain, type);
    console.log(`${type}:`, records);
  } catch (err) {
    console.log(`${type}: not found (${err.code})`);
  }
}

async function checkWebsite(domain) {
  try {
    const res = await fetch(`https://${domain}`, {
      signal: AbortSignal.timeout(5000),
    });
    console.log(`Website responded with status ${res.status}`);
  } catch (err) {
    console.log('Website could not be reached over HTTPS');
  }
}

async function main() {
  const domain = process.argv[2];
  if (!domain) {
    console.log('Usage: node checker.js example.com');
    return;
  }
  for (const type of ['A', 'MX', 'CNAME', 'NS']) {
    await showRecords(domain, type);
  }
  await checkWebsite(domain);
}

main();
