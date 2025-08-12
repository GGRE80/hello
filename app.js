const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'Hello from Railway minimal app!',
    timestamp: new Date().toISOString(),
    envPort: PORT
  });
});

app.get('/healthz', (_req, res) => res.status(200).send('ok'));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on 0.0.0.0:${PORT}`);
});
