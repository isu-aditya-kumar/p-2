import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import passport from "passport";
import dotenv from "dotenv";
import admin from "firebase-admin";
import helmet from "helmet";
import agenda from "./services/BackgroundService.js";
import { errorHandlerMiddleware } from "./middlewares/errorHandler.js";
import { verifyConnection } from "./config/emailConfig.js";
dotenv.config();

const app = express();
app.use(helmet());

const firebaseAdminKey = Buffer.from(
  process.env.FIREBASE_ADMIN_KEY,
  "base64"
).toString("utf-8");

admin.initializeApp({
  credential: admin.credential.cert(JSON.parse(firebaseAdminKey)),
  storageBucket: process.env.FIREBASE_BUCKET,
});

app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, true);
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
// Initialize Passport
app.use(passport.initialize());

// Import Passport configuration
import "./services/Passport.js";

app.get("/", (req, res) => {
  res.send("Job portal API");
});

//import routes
import authRoute from "./routes/authRoute.js";
import userRoute from "./routes/userRoute.js";
import jobRoute from "./routes/JobRoute.js";
import searchRoute from "./routes/searchRoute.js";

//use routes
app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/job", jobRoute);
app.use("/api/search", searchRoute);

// Error handling middleware
app.use(errorHandlerMiddleware);

try {
  await agenda.start();
  await verifyConnection();
  await mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("Database connected successfully");
  });
  app.listen(process.env.SERVER_PORT || 4000, () => {
    console.log("Server is running on port: ", process.env.SERVER_PORT || 4000);
  });
} catch (err) {
  console.log(err);
}
