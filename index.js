import "dotenv/config"; // must be first so env is ready for every import below
import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import mongoose from "mongoose";

import routes from "./app/routes/index.js";
import connectMongoDB from "./app/configs/dbConfig.js";
import { notFound, errorHandler } from "./app/middlewares/errorHandler.js";

const app = express();

// if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY));

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);
const allowedOrigins = [
  "http://localhost:3000",
  "http://192.168.51.28:3000",
  "https://parkhya-business-enquiry-app.vercel.app",
  "https://business.parkhya.co.in",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "HEAD", "PUT", "PATCH", "DELETE"],
    optionsSuccessStatus: 200,
    credentials: true,
  }),
);
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "localhost";

app.get("/", (req, res) =>
  res.status(200).send({ error: false, message: "Business Enquiry APIs" }),
);

routes(app);

// must be after routes
app.use(notFound);
app.use(errorHandler);

async function Server() {
  try {
    await connectMongoDB();

    const server = app.listen(PORT, HOST, () => {
      console.log(`Server running on http://${HOST}:${PORT}`);
    });

    const shutdown = (signal) => {
      console.log(`${signal} received, shutting down...`);
      server.close(async () => {
        await mongoose.connection.close();
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 10000).unref();
    };
    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Server Error:", error);
    process.exit(1);
  }
}

process.on("unhandledRejection", (err) =>
  console.error("Unhandled Rejection:", err),
);

Server();
