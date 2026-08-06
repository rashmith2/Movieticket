import express from "express";
import bookingController from "../controllers/bookingController.js";

const router = express.Router();

router.get("/seats/:showId", bookingController.getAvailableSeats);
router.post("/lock", bookingController.lockSeats);
router.post("/", bookingController.bookTickets);
router.delete("/:bookingId", bookingController.cancelBooking);

export default router;