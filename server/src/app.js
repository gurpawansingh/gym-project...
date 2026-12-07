import express from 'express';
import apiRouter from './routes/index.js';

const app = express();

app.disable('x-powered-by');
app.use('/api', apiRouter);

app.use((_request, response) => {
  response.status(404).json({ error: 'Route not found' });
});

export default app;
