"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const winston_1 = __importDefault(require("winston"));
const path_1 = __importDefault(require("path"));
const errorHandler_1 = require("./middleware/errorHandler");
const requestLogger_1 = require("./middleware/requestLogger");
const rateLimiter_1 = require("./middleware/rateLimiter");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const artist_routes_1 = __importDefault(require("./routes/artist.routes"));
const application_routes_1 = __importDefault(require("./routes/application.routes"));
const admin_routes_1 = __importDefault(require("./routes/admin.routes"));
const auth_1 = require("./middleware/auth");
const health_controller_1 = require("./controllers/health.controller");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Logger
exports.logger = winston_1.default.createLogger({
    level: 'info',
    format: winston_1.default.format.combine(winston_1.default.format.timestamp(), winston_1.default.format.json()),
    transports: [
        new winston_1.default.transports.Console({
            format: winston_1.default.format.combine(winston_1.default.format.colorize(), winston_1.default.format.simple())
        }),
        new winston_1.default.transports.File({ filename: 'logs/error.log', level: 'error' }),
        new winston_1.default.transports.File({ filename: 'logs/combined.log' })
    ]
});
// Security & Rate Limiting Middleware
app.use((0, helmet_1.default)({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: [
                "'self'",
                "'unsafe-inline'",
                "'unsafe-eval'",
                "https://cdnjs.cloudflare.com",
                "https://cdn.jsdelivr.net",
                "https://unpkg.com"
            ],
            scriptSrcAttr: ["'unsafe-inline'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
            imgSrc: ["'self'", "data:", "blob:", "https:"],
            connectSrc: [
                "'self'",
                "https://api.artnexus.ir",
                "https://artnexus.ir",
                "https://www.artnexus.ir",
                "http://localhost:5000"
            ]
        },
    },
}));
// ساخت لیست دامنه‌های مجاز به صورت پویا و ثابت
const allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:5500',
    'http://localhost:5500',
    'https://artnexus.ir',
    'https://www.artnexus.ir'
];
// اضافه کردن دامنه‌های داخل فایل .env به لیست مجاز
if (process.env.FRONTEND_URL)
    allowedOrigins.push(...process.env.FRONTEND_URL.split(','));
if (process.env.CORS_ORIGIN)
    allowedOrigins.push(...process.env.CORS_ORIGIN.split(','));
if (process.env.ALLOWED_ORIGINS)
    allowedOrigins.push(...process.env.ALLOWED_ORIGINS.split(','));
if (process.env.CLIENT_URL)
    allowedOrigins.push(...process.env.CLIENT_URL.split(','));
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        // اگر ریکوئست origin نداشت (مثل پستمن) یا دامنه در لیست مجاز بود
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        }
        else {
            // به جای ارور ۵۰۰، یک لاگ ثبت می‌کنیم و دسترسی را محدود می‌کنیم
            exports.logger.warn(`CORS blocked request from origin: ${origin}`);
            callback(null, false);
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
app.use((0, cookie_parser_1.default)());
// Rate limiting
app.use('/api/auth', rateLimiter_1.authLimiter);
app.use('/api', rateLimiter_1.apiLimiter);
// Logging
app.use(requestLogger_1.requestLogger);
// Serve Frontend Static Files from '../public' (relative to dist/ or src/)
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
// API Routes (versioned)
app.use('/api/v1/auth', auth_routes_1.default);
app.use('/api/v1/artists', artist_routes_1.default);
app.use('/api/v1/applications', application_routes_1.default);
app.use('/api/v1/admin', auth_1.adminOrDirector, admin_routes_1.default);
// Health Check
app.get('/health', health_controller_1.getHealth);
app.get('/api/v1/health', health_controller_1.getHealth);
// Root URL Handler — serves the main frontend index.html
app.get('/', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public', 'index.html'));
});
// 404 Handler — must be after all valid routes
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});
// Global Error Handler (must be last)
app.use(errorHandler_1.errorHandler);
// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGODB_URI);
        exports.logger.info('✅ MongoDB connected successfully');
    }
    catch (error) {
        exports.logger.error('❌ MongoDB connection error:', error);
        process.exit(1);
    }
};
// Start Server
const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        exports.logger.info(`🚀 Art Nexus Backend running on http://localhost:${PORT}`);
        exports.logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
        exports.logger.info('Security: JWT + Rate limiting + Helmet + Role-based access enabled');
    });
};
startServer();
// Graceful Shutdown
process.on('SIGTERM', () => {
    exports.logger.info('SIGTERM received. Shutting down gracefully...');
    mongoose_1.default.connection.close();
    process.exit(0);
});
exports.default = app;
