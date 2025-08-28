import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import chatbotRoutes from './routes/chatbot.route.js'

const app = express();
dotenv.config();

const port = process.env.PORT || 5550;

// ✅ middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
// app.use(cors());

// ✅ database connection
mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log("✅ Connected successful to MongoDB");
    })
    .catch((error) => {
        console.log("❌ Error connecting to MongoDB", error);
    });

// ✅ routing
app.use("/bot/v1/", chatbotRoutes);

app.listen(port, () => {
    console.log(`✅  Server is running on ${port}`);
});
