import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

export const authMiddleware = async(req,res,next)=>{
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1] || null;
    if(!token){
        return res.status(401).json({message:"Unauthorized"});
    }
    
    //verify the token:
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
        const user = await User.findById(decoded.userId);

        req.user = user;
        next();
    }catch(error){
        console.error(error);
        return res.status(401).json({message:"Unauthorized"});
    }
}