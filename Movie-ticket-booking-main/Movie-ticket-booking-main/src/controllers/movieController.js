import movieService from "../services/movieService.js";

const getMoviesAndShows = async (req, res) => {

    try {

        const movies = await movieService.getMoviesAndShows();

        res.status(200).json({
            success: true,
            count: movies.length,
            data: movies,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

export default {
    getMoviesAndShows,
};