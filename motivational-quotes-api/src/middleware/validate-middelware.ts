

// src/middelwares/validate.ts
import { Request, Response, NextFunction } from 'express';

// Middleware para validar los datos de la cita
export const validateQuote = (req: Request, res: Response, next: NextFunction): void => {

    const { text, author } = req.body
    if (!text || typeof text !== 'string') {
        res.status(400).json({ error: 'El campo "Texto" de la cita es requerido y debe ser una cadena' });
    }

    if (!author || typeof author !== 'string') {
        res.status(400).json({ error: 'El campo "Autor" de la cita es requerido y debe ser una cadena' });
    }
    next();
};

