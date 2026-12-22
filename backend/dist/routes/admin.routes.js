"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_controller_1 = require("../controllers/admin.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// All admin routes are protected for admin or director only
router.use(auth_1.adminOrDirector);
router.get('/dashboard', admin_controller_1.getDashboardStats);
router.get('/applications', admin_controller_1.getAllApplications);
router.put('/applications/:id/review', admin_controller_1.reviewApplication);
router.get('/artists', admin_controller_1.getAllArtists);
router.put('/artists/:id/status', admin_controller_1.updateArtistStatus);
exports.default = router;
