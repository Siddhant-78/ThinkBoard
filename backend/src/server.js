import express from "express";
import noteRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;



//middleware
app.use(express.json());
app.use('/api/notes', noteRoutes);

connectDB().then(() => {
    app.listen(5001, () => {
        console.log(`server is running on port:${PORT}`);
    });
}).catch(() => {
    console.log("Database connection failed");
});