import { requireAuth } from "@clerk/express";
import User from "../models/User.js";

export const protectRoute=[
    requireAuth(), //checks user authentication
//custom method that checks the user in the db
    async (req, res, next)=>{
        try {
            const clerkId=req.auth().userId;
            if (!clerkId) return res.status(401).json({msg:"Unauthorised - invalid token"});

            //find user in db by clerkId
            const user= await user.findOne({clerkId});

            if (!user) return res.status(4040).json({msg:"user not found"});

            //attach user to req
            req.user=user;

            next();
        } catch (error) {
            console.error("error in protectroute and middleware",error);
            res.status(500).json({message:"Internal server error"});
        }
    },
];