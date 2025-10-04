import express, { json } from 'express';
import { sessionRouter } from './routes/sessionRoutes.js';

const PORT = process.env.PORT ?? 4000;

const app = express();
app.use(json());
app.use('/api/sessions', sessionRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`[backend] chess-opening-trainer listening on port ${PORT}`);
});
