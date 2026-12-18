import { useState } from "react"
import {Navigate, NavLink} from "react-router-dom"
import axios from 'axios'
import toast  from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

function Login(){
     const [Email,setEmail]=useState("");
     const [password,setpassword]=useState("");
     const navigate=useNavigate()

    const getLogin=async()=>{
      try {
      const response= await axios.post("http://localhost:3000/user/login",{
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
        localStorage.setItem("jwt",response.data.token)
        setEmail("");
        setpassword("");
        navigate("/")
      } catch (error) {
        console.log("Error",error)
        toast.error(error.response.data.message || "User registeration failed")
      }
    }

    return(
        <>
          <div className="flex justify-center items-center w-screen h-screen bg-gray-100">
            <div className="flex flex-col justify-center w-95 bg-white shadow-md rounded-md p-6 space-y-3" >
            <h1 className="font-bold text-2xl text-center mb-5">Login</h1>
            <label id="email" className="font-bold">Email</label>
            <input onChange={(e)=>setEmail(e.target.value)} id="email" type="email" placeholder="Enter your Email" className="p-2 rounded border forced-colors:bg-gray-100"/>
            <label id="pass" className="font-bold">Password</label>
            <input onChange={(e)=>setpassword(e.target.value)} id="pass" type="password" placeholder="Enter your password" className="p-2 rounded border forced-colors:bg-gray-100" />
            <button onClick={getLogin} className="text-white bg-blue-600 hover:bg-blue-700 duration-200 border rounded-lg py-2 px-1 font-semibold text-center cursor-pointer">login</button>
            <p className="text-center font-semibold ">Already have an account?<NavLink to="/signup" className="text-blue-500 hover:text-blue-600 duration-200 hover:underline cursor-pointer">New user</NavLink></p>
          </div>
          </div>
        </>
    )
}
export default Login