import redis from "../config/redis.js";
import bookingModel from "../models/bookingModel.js";
import bookingEvent from "../events/bookingEvent.js";

const getAvailableSeats = async (showId) => {

    const cacheKey = `available_seats_${showId}`;

    const cache = await redis.get(cacheKey);

    if (cache) {

        console.log("Seats From Redis");

        return JSON.parse(cache);

    }

    const seats = await bookingModel.getAvailableSeats(showId);

    await redis.set(cacheKey, JSON.stringify(seats));

    console.log("Seats From PostgreSQL");

    return seats;
};

const lockSeats = async (userId, showId, seatIds) => {

    const lockedSeats = [];

    for (const seatId of seatIds) {

        const key = `seat_lock:${showId}:${seatId}`;

        const isLocked = await redis.get(key);

        if (isLocked) {

            return {
                success: false,
                message: `Seat ${seatId} is already locked`
            };

        }

        await redis.set(key, userId, "EX", 300);

        lockedSeats.push(seatId);

    }

    return {
        success: true,
        message: "Seats Locked Successfully",
        lockedSeats,
    };

};

const bookTickets = async (userId, showId, seatIds) => {

    for (const seatId of seatIds) {

        const key = `seat_lock:${showId}:${seatId}`;

        const lockedBy = await redis.get(key);

        if (!lockedBy) {

            return {
                success: false,
                message: `Seat ${seatId} is not locked`
            };

        }

        if (Number(lockedBy) !== Number(userId)) {

            return {
                success: false,
                message: `Seat ${seatId} is locked by another user`
            };

        }

    }

    const bookingId = await bookingModel.createBooking(
        userId,
        showId
    );

    for (const seatId of seatIds) {

        await bookingModel.addBookingSeat(
            bookingId,
            seatId
        );

        await bookingModel.updateSeatStatus(
            seatId
        );

        await redis.del(
            `seat_lock:${showId}:${seatId}`
        );

    }

    await redis.del(`available_seats_${showId}`);

    bookingEvent.emit("bookingConfirmed", {
        booking_id: bookingId,
        user_id: userId,
        show_id: showId,
        seat_ids: seatIds,
    });

    return {
        success: true,
        booking_id: bookingId,
        message: "Booking Successful"
    };

};

const cancelBooking = async (bookingId) => {

    const booking = await bookingModel.getBooking(bookingId);

    if (!booking) {

        return {
            success: false,
            message: "Booking not found"
        };

    }

    const seats = await bookingModel.getBookingSeats(bookingId);

    await bookingModel.cancelBooking(bookingId);

    for (const seat of seats) {

        await bookingModel.releaseSeat(seat.seat_id);

    }

    await redis.del(`available_seats_${booking.show_id}`);

    return {
        success: true,
        message: "Booking Cancelled Successfully"
    };

};

export default {
    getAvailableSeats,
    lockSeats,
    bookTickets,
    cancelBooking,
};