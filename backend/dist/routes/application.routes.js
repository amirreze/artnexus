"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const application_controller_1 = require("../controllers/application.controller");
const auth_1 = require("../middleware/auth"); // همان نگهبان امنیتی ما
const router = (0, express_1.Router)();
// فقط ادمین‌ها و مدیران به این مسیرها دسترسی دارند
router.get('/', auth_1.adminOrDirector, application_controller_1.getApplications);
router.put('/:id/status', auth_1.adminOrDirector, application_controller_1.updateApplicationStatus);
exports.default = router;
