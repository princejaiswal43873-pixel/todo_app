import mongoose from "mongoose";

const todoschema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})
const todo=mongoose.model("Todo",todoschema);
export default todo;