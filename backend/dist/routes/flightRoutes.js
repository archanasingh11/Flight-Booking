"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const FlightsController_1 = require("../controllers/FlightsController");
const router = (0, express_1.Router)();
router.post("/search", FlightsController_1.searchFlights);
router.post("/seed", FlightsController_1.seedFlights);
exports.default = router;
