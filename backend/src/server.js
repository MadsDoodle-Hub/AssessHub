import express from "express";
import cors from "cors";
import { ENV } from "./lib/env.js";

const app = express();

/* ------------------ CORS (ADD THIS) ------------------ */
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://your-frontend.vercel.app"
  ],
  credentials: true
}));

/* ------------------ MIDDLEWARES ------------------ */
app.use(express.json());

/* ------------------ ROUTES ------------------ */
app.get("/health", (req, res) => {
  res.status(200).json({ msg: "api is up and running" });
});

app.get("/books", (req, res) => {
  res.status(200).json({ msg: "this is the book endpoint" });
});

/* ------------------ START SERVER ------------------ */
const PORT = ENV.PORT || 3000;
app.listen(PORT, () => {
  console.log("server is running on port:", PORT);
});
