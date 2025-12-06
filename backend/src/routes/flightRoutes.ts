import { Router } from "express";
import { searchFlights, seedFlights, getLocations, getFlightById } from "../controllers/FlightsController";

const router = Router();

router.post("/search", searchFlights);
router.post("/seed", seedFlights);
router.get("/locations", getLocations);
router.get("/:id", getFlightById);

export default router;
