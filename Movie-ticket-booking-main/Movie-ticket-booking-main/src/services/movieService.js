import redis from "../config/redis.js";
import movieModel from "../models/movieModel.js";

const CACHE_KEY = "movies_and_shows";

const getMoviesAndShows = async () => {

    const cacheData = await redis.get(CACHE_KEY);

    if (cacheData) {
        console.log("Data From Redis");

        return JSON.parse(cacheData);
    }

    const movies = await movieModel.getMoviesAndShows();

    await redis.set(CACHE_KEY, JSON.stringify(movies));

    console.log("Data From PostgreSQL");

    return movies;
};

export default {
    getMoviesAndShows,
};