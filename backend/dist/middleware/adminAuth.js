"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminAuth = void 0;
const adminAuth = (req, res, next) => {
    // نگهبان نام کاربری و رمز را از شخصی که می‌خواهد وارد شود می‌پرسد
    const user = req.headers['admin-username'];
    const pass = req.headers['admin-password'];
    // نگهبان این اطلاعات را با گاوصندوق (همان فایل env) مطابقت می‌دهد
    const realUser = process.env.ADMIN_USERNAME;
    const realPass = process.env.ADMIN_PASSWORD;
    // اگر همه‌چیز درست بود
    if (user === realUser && pass === realPass) {
        next(); // در را باز کن و اجازه بده برود داخل!
    }
    else {
        // اگر رمز اشتباه بود
        res.status(401).json({ message: 'ایست! نام کاربری یا رمز عبور اشتباه است.' }); // در را ببند!
    }
};
exports.adminAuth = adminAuth;
