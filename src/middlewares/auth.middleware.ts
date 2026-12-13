import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User, UserRole } from '../entities/user.entity';
import { getEm } from '../env/postgresql-connection';

interface TokenPayload {
  id: string;
  email: string;
  role: UserRole;
}

export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authorization token is missing' });
    return;
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    res.status(401).json({ error: 'Authorization token is missing' });
    return;
  }

  let payload: TokenPayload;
  try {
    payload = jwt.verify(token, 'SECRET_KEY') as TokenPayload;
  } catch {
    res.status(403).json({ error: 'Invalid token' });
    return;
  }

  const em = await getEm();
  const user = await em.findOne(User, { id: payload.id });
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  req.user = {
    id: user.id,
    email: user.email,
    role: user.role,
  };
  next();
};
