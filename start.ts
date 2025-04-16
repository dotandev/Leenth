import express from 'express';
import dotenv from 'dotenv'
import { rateRouter } from './rateLimiter';
dotenv.config()

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(rateRouter);

app.listen(PORT, () => {
  console.log(`Rate Limiter running on port ${PORT}`);
});
