import dotenv from "dotenv";
dotenv.config();

import "./config/db.js";
import "./config/redis.js";

import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});