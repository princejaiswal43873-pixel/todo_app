import user from "../MODEL/user.js";
import {z} from "zod"
import bcrypt from 'bcrypt';
import generateTokenAndSaveInCookies from "../Middleware/auth.js";

const userschema=z.object({
    username:z.string().min(3,{message:"username have atleast 3 character"}),
    Email:z.string().email({message:"Invalid Email"}),
    password:z.string().min(6,{message:"password contain atleast 6 character"})
});


export const login=async(req,res)=>{
    try {
        const {Email,password}=req.body;
       const userexits=await user.findOne({Email}).select("password")

       if(!userexits || !(await bcrypt.compare(password,userexits.password))){
           return res.status(400).json({
            message:"Invalid email or password"
           })
       }
        const token=await generateTokenAndSaveInCookies(userexits._id,res);
        res.status(200).json({
        message:"Login successfully",
        userexits,
        token
       })
    } catch (error) {
        res.status(400).json({
            errors:error
        })
    }
}
export const signup=async(req,res)=>{
    try {
       const {username,Email,password}=req.body;
       if(!Email && !username && !password){
           return res.status(400).json({
            message:"All field are required"
           })
       }
       const validation=userschema.safeParse({username,Email,password});

       if(!validation.success){
          const errmessage=validation.error.issues.map((err)=>err.message)
          return res.status(400).json({
            errors:errmessage
          })
       }
       const hashpassword=await bcrypt.hash(password,10);

       const userexist= await user.findOne({Email});
       if(userexist){
        const token=await generateTokenAndSaveInCookies(userexist._id,res)
        return res.status(200).json({
            message:"user is already exist",
            userexist,
            token
        })
       }else{
        const name=await user.create({username,Email,password:hashpassword})
        const token=await generateTokenAndSaveInCookies(name._id,res);
        res.status(200).json({
            message:"User is successfully created",
            name,
            token
        })
       }
    } catch (error) {
        res.status(400).json({
            errors:error.message
            
        })
    }
}
export const logout=async(req,res)=>{
    try {
        res.clearCookie("jwt",{
            path:"/",
        })
        res.status(200).json({
            message:"User logout successfully"
        })
    } catch (error) {
        res.status(400).json({
            errors:error.message
        })
    }
}