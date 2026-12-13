import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { registerSchema, loginSchema } from '../schemas/auth.schema';
import { User } from '../entities/user.entity';
import { getEm } from '../env/postgresql-connection';

const JWT_SECRET = 'SECRET_KEY';

export const registerController = async (req: Request, res: Response): Promise<void> => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid request body' });
    return;
  }

  const em = await getEm();
  const existingUser = await em.findOne(User, { email: parsed.data.email });
  if (existingUser) {
    res.status(409).json({ error: 'User with such email already exists' });
    return;
  }

  const hashedPassword = await bcrypt.hash(parsed.data.password, 10);
  const newUser = em.create(User, {
    id: uuidv4(),
    email: parsed.data.email,
    password: hashedPassword,
    role: parsed.data.role,
  });
  await em.persistAndFlush(newUser);

  res.status(201).json({
    data: {
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
    },
    error: null,
  });
};

export const loginController = async (req: Request, res: Response): Promise<void> => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const em = await getEm();
  const user = await em.findOne(User, { email: parsed.data.email });
  if (!user) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const isMatch = await bcrypt.compare(parsed.data.password, user.password);
  if (!isMatch) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '2h' },
  );

  res.status(200).json({
    data: { token },
    error: null,
  });
};
