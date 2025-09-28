
import{ Request, Response, NextFunction } from 'express';
// src/routes/quotes-router.ts

import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ mensaje: 'Lista de frases motivacionales' });
});

export default router;

