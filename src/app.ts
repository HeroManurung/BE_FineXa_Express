import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import analyticsRoutes from './routes/analyticsRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import faqRoutes from './routes/faqRoutes';
import userRoutes from './routes/userRoutes';
import authRoutes from './routes/authRoutes';
import questionnaireRoutes from './routes/questionnaireRoutes';
import assetRoutes from './routes/assetRoutes';
import passwordResetRoutes from './routes/passwordResetRoutes';
import berandaMobileRoute from './routes/BerandaMobileRoute';
import catatLog from './middlewares/logMiddleware';

const app = express();

app.set('trust proxy', 1);

// Middleware
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json());

// Rate Limiter untuk mencegah spam / brute force (A15)
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 menit
    max: 150, // maksimal 150 request per IP dalam 15 menit
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Terlalu banyak permintaan dari IP ini, silakan coba lagi nanti.'
    }
});
app.use('/api', apiLimiter);

app.use(catatLog);

// Routes (Lobby Method)
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/faq', faqRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/mobile/questionnaire', questionnaireRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/password', passwordResetRoutes);
app.use('/api/beranda', berandaMobileRoute);

export default app;