import mongoose from "mongoose";

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("MongoDB is connected here now");
    } catch (error) {
        console.log("Error",error);
    }
}
export default connectDB;