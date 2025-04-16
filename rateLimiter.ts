import { Request, Response, Router } from 'express';
import { z } from 'zod';
import { checkRateLimit } from './service';
import { RateLimitRequest } from './types';

export const rateRouter = Router();

const RateLimitSchema = z.object({
  identifier: z.string().min(3),
  resource: z.string().min(1),
});

rateRouter.post('/leenth/check', async (req: Request, res: Response) => {
  const parse = RateLimitSchema.safeParse(req.body);

  if (!parse.success) {
    res.status(400).json({
      error: 'Invalid request',
      details: parse.error.flatten(),
    });
  }

  try {
    const result = await checkRateLimit(parse.data as RateLimitRequest);

    if (!result.allowed) {
      res.status(429).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    console.error('Rate limiter error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

rateRouter.get("/leenth", async (req: Request, res: Response) => {
    res.json("Welcome To Leenth!")
})