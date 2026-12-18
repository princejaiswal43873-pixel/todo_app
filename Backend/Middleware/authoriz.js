import user from "../MODEL/user.js";
import jwtToken from "jsonwebtoken"
export const authorization = async(req, res, next) => {
    const token=req.cookies.jwt;
     if(!token){
        res.status(404).json({
            message:"Unauthorize"
        })
     }
     try {
        const decoded=jwtToken.verify(token,process.env.JWT_SCRETE)
        const exits  =await user.findById(decoded.userId);
        console.log(exits);
        req.user=exits;
     } catch (error) {
        res.status(401).json({
            message:error.message
        })
     }
     next();
};