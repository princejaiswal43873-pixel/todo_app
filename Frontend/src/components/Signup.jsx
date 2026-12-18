import { useState } from "react"
import {NavLink} from "react-router-dom"
import axios from 'axios'
import toast  from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

function Signup(){
     
     const [username,setusername]=useState("");
     const [Email,setEmail]=useState("");
     const [password,setpassword]=useState("");
     const navigate=useNavigate()

    const getSignup=async()=>{
      try {
      const response= await axios.post("http://localhost:3000/user/signup",{
           username:username,
           Email:Email,
           password:password
        },{
          withCredentials:true,
          headers:{
            "Content-Type":"application/json"
          }
        })
        console.log(response.data);
        toast.success(response.data.message);
        localStorage.setItem("jwt",response.data.token);
        setEmail("");
        setpassword("");
        setusername("");
        navigate('/login')
      } catch (error) {
        console.log("Error",error)
        toast.error(error.response.data.errors || "User registeration failed")
      }
    }

    return(
        <>
          <div className="flex justify-center items-center w-screen h-screen bg-gray-100">
            <div className="flex flex-col justify-center w-95 bg-white shadow-md rounded-md p-6 space-y-3" >
            <h1 className="font-bold text-2xl text-center mb-5">Signup</h1>
            <label id="name" className="font-bold">Username</label>
            <input onChange={(e)=>setusername(e.target.value)} id="name" type="text" placeholder="Enter your username " className="p-2 rounded border forced-colors:bg-gray-100"/>
            <label id="email" className="font-bold">Email</label>
            <input onChange={(e)=>setEmail(e.target.value)} id="email" type="email" placeholder="Enter your Email" className="p-2 rounded border forced-colors:bg-gray-100"/>
            <label id="pass" className="font-bold">Password</label>
            <input onChange={(e)=>setpassword(e.target.value)} id="pass" type="password" placeholder="Enter your password" className="p-2 rounded border forced-colors:bg-gray-100" />
            <button onClick={getSignup} className="text-white bg-blue-600 hover:bg-blue-700 duration-200 border rounded-lg py-2 px-1 font-semibold text-center cursor-pointer">signup</button>
            <p className="text-center font-semibold ">Already have an account?<NavLink to="/login" className="text-blue-500 hover:text-blue-600 duration-200 hover:underline cursor-pointer">Login</NavLink></p>
          </div>
          </div>
        </>
    )
}
export default Signup