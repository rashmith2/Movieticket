import pool from "../config/db.js";

const getMoviesAndShows = async () => {
    const query = `
        SELECT
            m.movie_id,
            m.title,
            m.genre,
            m.duration,
            m.language,
            s.show_id,
            s.theatre_name,
            s.show_time,
            s.ticket_price
        FROM movies m
        JOIN shows s
        ON m.movie_id = s.movie_id
        ORDER BY s.show_time;
    `;

    const result = await pool.query(query);

    return result.rows;
};

export default {
    getMoviesAndShows,
};