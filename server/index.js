import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, '../client/dist');
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.static(dist));

// SPA fallback: any non-file GET returns index.html
app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`TaskBoard running at http://localhost:${PORT}`);
});
