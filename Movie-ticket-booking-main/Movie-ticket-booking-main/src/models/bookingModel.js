import pool from "../config/db.js";

const getAvailableSeats = async (showId) => {

    const query = `
        SELECT seat_id, seat_number, seat_status
        FROM seats
        WHERE show_id = $1
        ORDER BY seat_number;
    `;

    const result = await pool.query(query, [showId]);

    return result.rows;
};

const createBooking = async (userId, showId) => {

    const query = `
        INSERT INTO bookings(user_id, show_id)
        VALUES($1,$2)
        RETURNING booking_id;
    `;

    const result = await pool.query(query, [userId, showId]);

    return result.rows[0].booking_id;
};

const addBookingSeat = async (bookingId, seatId) => {

    await pool.query(
        `
        INSERT INTO booking_seats(booking_id, seat_id)
        VALUES($1,$2)
        `,
        [bookingId, seatId]
    );

};

const updateSeatStatus = async (seatId) => {

    await pool.query(
        `
        UPDATE seats
        SET seat_status='BOOKED'
        WHERE seat_id=$1
        `,
        [seatId]
    );

};

const getBookingSeats = async (bookingId) => {

    const query = `
        SELECT seat_id
        FROM booking_seats
        WHERE booking_id = $1
    `;

    const result = await pool.query(query, [bookingId]);

    return result.rows;
};

const getBooking = async (bookingId) => {

    const query = `
        SELECT *
        FROM bookings
        WHERE booking_id = $1
    `;

    const result = await pool.query(query, [bookingId]);

    return result.rows[0];
};

const cancelBooking = async (bookingId) => {

    await pool.query(
        `
        UPDATE bookings
        SET booking_status='CANCELLED'
        WHERE booking_id=$1
        `,
        [bookingId]
    );

};

const releaseSeat = async (seatId) => {

    await pool.query(
        `
        UPDATE seats
        SET seat_status='AVAILABLE'
        WHERE seat_id=$1
        `,
        [seatId]
    );

};

const getUserBookings = async (userId) => {

    const query = `
        SELECT
            m.title,
            m.genre,
            m.language
        FROM bookings b
        JOIN shows s
            ON b.show_id = s.show_id
        JOIN movies m
            ON s.movie_id = m.movie_id
        WHERE b.user_id = $1
        AND b.booking_status = 'BOOKED';
    `;

    const result = await pool.query(query,[userId]);

    return result.rows;

};

const getAllMovies = async () => {

    const result = await pool.query(`
        SELECT
            title,
            genre,
            language
        FROM movies
    `);

    return result.rows;

};
const getRecommendedMovies = async (userId) => {

    const query = `
        SELECT *
        FROM movies
        WHERE movie_id NOT IN (

            SELECT s.movie_id
            FROM bookings b
            JOIN shows s
            ON b.show_id = s.show_id

            WHERE b.user_id = $1
            AND b.booking_status='BOOKED'

        );
    `;

    const result = await pool.query(query,[userId]);

    return result.rows;
};
export default {
    getAvailableSeats,
    createBooking,
    addBookingSeat,
    updateSeatStatus,
    getBookingSeats,
    getBooking,
    cancelBooking,
    releaseSeat,
    getUserBookings,
    getAllMovies,
    getRecommendedMovies
};