import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import bookingModel from "../models/bookingModel.js";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const recommendMovie = async(userId)=>{

    const bookings = await bookingModel.getUserBookings(userId);

    const movies = await bookingModel.getRecommendedMovies(userId);

    const prompt = `
You are an AI Movie Recommendation System.

User Booking History:
${JSON.stringify(bookings, null, 2)}

Available Movies:
${JSON.stringify(movies, null, 2)}

Instructions:
1. Analyze the user's booking history.
2. Find the user's favorite genres and languages.
3. DO NOT recommend any movie the user has already booked.
4. Recommend only movies from the Available Movies list.
5. Recommend exactly 3 different movies.
6. For each recommendation provide:
   - Movie Name
   - Genre
   - Language
   - Reason for recommendation
7. Return the response in JSON format.

Example:

[
  {
    "movie":"Jailer",
    "genre":"Action",
    "language":"Tamil",
    "reason":"You enjoy Action movies and haven't watched this movie."
  }
]
`;

    const response = await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:prompt
    });

    return response.text;

}

export default{
    recommendMovie
}