console.log('Boot at', new Date().toLocaleTimeString());

const express = require('express');
const app = express();
app.get('/', (_req, res) => res.send('Hi Vinayak, New Version available: Hello from Express on Windows! (V2)'));
const port = process.env.PORT || 3000;
app.get('/api/ping', (_req, res) =>
  res.json({ ok: true, time: new Date().toISOString() })
);


app.listen(port, () => console.log(`Server running: http://localhost:${port}`));
