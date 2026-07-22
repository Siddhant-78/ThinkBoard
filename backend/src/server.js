import express from "express";
import noteRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

// Serverless DB Connection Middleware
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

//middleware
app.use(
  cors({
    origin: ["http://localhost:5173", process.env.FRONTEND_URL || "*"], // Allow local & production frontend
  })
);

app.use(express.json());
app.use('/api/notes', noteRoutes);

// Export the app for Vercel Serverless Functions
export default app;

// Only listen locally, Vercel manages the server in production
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
}