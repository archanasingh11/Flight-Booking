"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const BookingsController_1 = require("../controllers/BookingsController");
const router = (0, express_1.Router)();
router.post("/create", BookingsController_1.createBooking);
router.get("/:id", BookingsController_1.getBooking);
exports.default = router;
