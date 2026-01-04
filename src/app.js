import express from 'express';
import router from './routes/laptop.route.js';

const app = express();

app.use(express.json());

app.use('/api/laptops',router);

export default app;