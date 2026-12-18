import jwtToken from 'jsonwebtoken'
import user from '../MODEL/user.js'

const generateTokenAndSaveInCookies=async(userId,res)=>{
   const token=jwtToken.sign({userId},process.env.JWT_SCRETE,{expiresIn:"10d"})
   //     this token is expire in 10 days;


   res.cookie("jwt",token,{
    httpOnly:true,
    secure:false,
    sameSite:"lax",
    path:"/"
   })

   await user.findByIdAndUpdate(userId,{token})
   return token;
}
export default generateTokenAndSaveInCookies;