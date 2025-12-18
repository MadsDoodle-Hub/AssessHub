import express from "express";
import cors from "cors";
import { ENV } from "./lib/env.js";
import { connectDB } from "./lib/db.js";
import {serve} from "inngest/express";
import {inngest,functions} from "./lib/inngest.js";

const app = express();

/* ------------------ CORS (ADD THIS) ------------------ */
app.use(express.json())
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://assess-hub.vercel.app/"
  ],
  credentials: true //server allows the browser to include cookes on request
}));

app.use("/api/inngest",serve({client:inngest, functions})); 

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


const startSever = async ()=>{
    try{
        await connectDB();
        app.listen(PORT, ()=> console.log("Server is up and running on port:", PORT));

    } catch(error){
        console.error("error starting the server", erorr);
    }
};

startSever();
