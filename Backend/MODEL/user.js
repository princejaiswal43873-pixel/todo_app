import mongoose from "mongoose";


const userSchema=new mongoose.Schema({
      username:{
        type:String,
        requied:true
      },
      Email:{
        type:String,
        requied:true,
        unique:true
      },
      password:{
        type:String,
        required:true,
        default:true
      },
      token:{
        type:String
      }
})
const user=mongoose.model("User",userSchema)
export default user;