import mongoose from "mongoose";

import {ENV} from "./env.js";

export const connectDB= async ()=>{
    try{
        const conn= await mongoose.connect(ENV.DB_URL);
        console.log("CONNECTED TO MONDODB", conn.connection.host);
    } catch(error){
        console.error("error connecting to mogodb database", error);
        process.exit(1); //1 means failure
    }
}