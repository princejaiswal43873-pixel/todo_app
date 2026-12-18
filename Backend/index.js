import express from 'express'
import dotenv from "dotenv"
import connectDB from './MongoDB/connectDB.js';
import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import router from './ROUTER/todo.js';
import userRouter from './ROUTER/user.js'
import cors from 'cors'
import cookieParser from 'cookie-parser';

const app=express();
dotenv.config();
const PORT=process.env.PORT;

/// connection to MongoDb
connectDB();

app.use(cookieParser());
app.use(cors({
    origin:process.env.Frontend_URL,
    credentials: true,
    methods:["GET","PUT","POST","DELETE"],
    allowedHeaders:["Content-Type","Authorization"]
}));

/// routes
app.use(express.json());
app.use("/todo",router);
app.use("/user",userRouter);

app.get("/",(req,res)=>{
    res.send("hello hello bhai prince is here don't worry hello hello bhai")
})
app.listen(PORT,()=>{
    console.log("Prince server is run");
})