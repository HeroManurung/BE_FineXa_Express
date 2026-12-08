import pool from '../config/database';

export interface ActivityLogInput {
  method: string;
  url: string;
  statusCode: number;
  durationMs: number;
  ipAddress: string;
  errorMessage?: string | null;
}

export const simpanLog = async (data: ActivityLogInput) => {
  await pool.query(
    `INSERT INTO activity_logs (method, url, status_code, duration_ms, ip_address, error_message)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      data.method,
      data.url,
      data.statusCode,
      data.durationMs,
      data.ipAddress,
      data.errorMessage || null
    ]
  );
};

export const ambilSemuaLog = async (limit: number = 50) => {
  const [rows] = await pool.query(
    'SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT ?',
    [limit]
  );
  return rows;
};