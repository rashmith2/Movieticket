import bookingService from "../services/bookingService.js";

const getAvailableSeats = async (req, res) => {

    try {

        const { showId } = req.params;

        const seats = await bookingService.getAvailableSeats(showId);

        res.status(200).json({
            success: true,
            totalSeats: seats.length,
            data: seats,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const lockSeats = async (req, res) => {

    try {

        const { user_id, show_id, seat_ids } = req.body;

        const result = await bookingService.lockSeats(
            user_id,
            show_id,
            seat_ids
        );

        if (!result.success) {

            return res.status(400).json(result);

        }

        res.status(200).json(result);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const bookTickets = async (req, res) => {

    try {

        const { user_id, show_id, seat_ids } = req.body;

        const result = await bookingService.bookTickets(
            user_id,
            show_id,
            seat_ids
        );

        if (!result.success) {

            return res.status(400).json(result);

        }

        res.status(201).json(result);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const cancelBooking = async (req, res) => {

    try {

        const { bookingId } = req.params;

        const result = await bookingService.cancelBooking(bookingId);

        if (!result.success) {

            return res.status(404).json(result);

        }

        res.status(200).json(result);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

export default {
    getAvailableSeats,
    lockSeats,
    bookTickets,
    cancelBooking,
};