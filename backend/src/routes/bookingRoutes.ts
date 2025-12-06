import { Router } from "express";
import { createBooking, getBooking, getUserBookings } from "../controllers/BookingsController";

const router = Router();

router.post("/create", createBooking);
router.get("/user/:userId", getUserBookings);
router.get("/:id", getBooking);

export default router;
