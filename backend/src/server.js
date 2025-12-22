import express from "express";
import cors from "cors";
import { ENV } from "./lib/env.js";
import { connectDB } from "./lib/db.js";
import {serve} from "inngest/express";
import {inngest,functions} from "./lib/inngest.js";
import {clerkMiddleware} from '@clerk/express';
import { protectRoute } from "./middleware/protectRoute.js";

import chatRoutes from "./routes/chatRoutes.js";
import sessionRoutes from "./routes/sessionRoute.js";

const app = express();

/* ------------------ CORS (ADD THIS) ------------------ */
app.use(express.json())
const clientUrl = ENV.CLIENT_URL
  ? (ENV.CLIENT_URL.endsWith("/") ? ENV.CLIENT_URL.slice(0, -1) : ENV.CLIENT_URL)
  : undefined;

const allowedOrigins = [
  "http://localhost:5173",
  "https://assess-hub.vercel.app",
  clientUrl,
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    // allow non-browser clients (no Origin header)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) return callback(null, true);

    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

app.use(clerkMiddleware()); //this add auth field to reuqest object: req.auth()

app.use("/api/inngest",serve({client:inngest, functions})); 
app.use("/api/chat", chatRoutes);
app.use("/api/sessions", sessionRoutes);

/* ------------------ MIDDLEWARES ------------------ */
app.use(express.json());

/* ------------------ ROUTES ------------------ */
app.get("/health", (req, res) => {
  res.status(200).json({ msg: "api is up and running" });
});


/* ------------------ START SERVER ------------------ */
const PORT = ENV.PORT || 3000;


const startSever = async ()=>{
    try{
        await connectDB();
        app.listen(PORT, ()=> console.log("Server is up and running on port:", PORT));

    } catch(error){
        console.error("error starting the server", erorr);
    }
};

startSever();
