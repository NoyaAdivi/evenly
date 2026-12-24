'use strict';
const { createApp } = require('./app');
const keepalive = require('./keepalive');

const port = Number(process.env.PORT) || 3000;
const server = createApp().listen(port, () => {
  console.log(`Evenly is running on http://localhost:${port}`);
});

// only on the live server, not on a developer's machine or in CI
if (process.env.RAILWAY_PROJECT_ID) keepalive.start();

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
