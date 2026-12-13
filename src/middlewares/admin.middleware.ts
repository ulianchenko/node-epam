import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../entities/user.entity';

export const requireAdmin = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user || req.user.role !== UserRole.ADMIN) {
    res.status(403).json({ error: 'Forbidden: admin role required' });
    return;
  }
  next();
};
