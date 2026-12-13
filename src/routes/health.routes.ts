import { Router, Request, Response } from 'express';
import { initOrm } from '../env/postgresql-connection';

const healthRouter = Router();

healthRouter.get('/health', async (_req: Request, res: Response): Promise<void> => {
  try {
    const orm = await initOrm();
    await orm.em.getConnection().execute('SELECT 1');
    res.status(200).json({
      status: 'OK',
      uptime: process.uptime(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Database connection failed';
    res.status(500).json({
      status: 'ERROR',
      message,
    });
  }
});

export default healthRouter;
