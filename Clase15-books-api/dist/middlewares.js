"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.authMiddleware = exports.globalLogger = void 0;
const globalLogger = (req, res, next) => {
    console.log('Middleware global: se recibió una solicitud');
    next();
};
exports.globalLogger = globalLogger;
const authMiddleware = (req, res, next) => {
    const token = req.headers['authorization'];
    if (token === '123456') {
        next();
    }
    else {
        res.status(401).json({ error: 'Token inválido o faltante' });
    }
};
exports.authMiddleware = authMiddleware;
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ status: 'error', message: err.message });
};
exports.errorHandler = errorHandler;
