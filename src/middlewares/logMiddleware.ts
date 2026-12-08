import { Request, Response, NextFunction } from 'express';
import { simpanLog } from '../models/LogModel';

const catatLog = (req: Request, res: Response, next: NextFunction) => {
  const waktuMulai = Date.now();

  res.on('finish', async () => {
    const durasiMs = Date.now() - waktuMulai;
    const method = req.method;
    const url = req.originalUrl.split('?')[0];
    const statusCode = res.statusCode;
    const ipAddress = req.ip || req.socket.remoteAddress || 'unknown';
    const errorMessage = res.locals.errorMessage || null;

    // 1. Cetak ke terminal / log Railway
    const waktu = new Date().toLocaleTimeString('id-ID');
    const teksLog = `[${waktu}] ${method} ${url} -> ${statusCode} (${durasiMs}ms)${errorMessage ? ` | Error: ${errorMessage}` : ''}`;

    if (statusCode >= 400) {
      console.error(teksLog);
    } else {
      console.log(teksLog);
    }

    // 2. Simpan ke DB lewat LogModel
    try {
      await simpanLog({
        method,
        url,
        statusCode,
        durationMs: durasiMs,
        ipAddress,
        errorMessage
      });
    } catch (err: any) {
      console.error('Gagal menyimpan log ke database:', err.message);
    }
  });

  next();
};

export default catatLog;