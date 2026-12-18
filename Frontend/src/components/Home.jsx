import { useEffect, useState } from "react"
import axios from "axios"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";


function Home(){

    const[todos,settodos]=useState([]);
    const[error,seterror]=useState(null);
    const[loading,setloading]=useState(false);
    const[newtodo,setnewtodo]=useState("");
    const nagivate=useNavigate();


    useEffect(()=>{
       const getTodo=async()=>{
        try {
            setloading(true);
            const response=await axios.get("http://localhost:3000/todo/fetch",{
                withCredentials:true,
                headers:{
                    "Content-Type":"application/json"
                }
            }
            )
            console.log(response.data.todos);
            settodos(response.data.todos)
            seterror(null);
        } catch (error) {
            console.log("Error",error);
            seterror("Failed to fetch a todo")
        }finally{
            setloading(false)
        }
       }
       getTodo();
    },[])

    const createTodo=async(newtodo)=>{
        console.log(newtodo);
        if(!newtodo){
            return;
        }
        try {
        const response= await axios.post("http://localhost:3000/todo/create",{
            title:newtodo,
            completed:false
         },{
            withCredentials:true
         })  
        settodos(todos=>[...todos,response.data.todocreated])
        setnewtodo("") 
        } catch (error) {
            console.log("Error",error);
            seterror("failed to create todo")
        }
    }

    const todostatus=async(id)=>{
        const todo=todos.find((t)=>t._id===id);
        try {
            const response=await axios.put(`http://localhost:3000/todo/update/${id}`,{
                ...todo,
                completed:!todo.completed
            },{
                withCredentials:true
            })
            console.log(response.data.todoexist);
           settodos(todos.map((t)=>(t._id===id?response.data.todoexist:t)))
        } catch (error) {
            console.log("Error",error);
            console.log("Failed to update todo")
             
        }
    }

    const tododelete=async(id)=>{
        try {
           const response=await axios.delete(`http://localhost:3000/todo/delete/${id}`,{
            withCredentials:true
           })
           settodos(todos.filter((t)=>t._id!==id)) 
        } catch (error) {
            console.log("error",error);
            seterror("Failed to delete")
        }
    }

    const logout=async()=>{
       try {
        const response= await axios.get("http://localhost:3000/user/logout",{
            withCredentials:true
        })
        console.log(response.data);
        toast.success(response.data.message);
        localStorage.removeItem("jwt");
        nagivate('/login')
       } catch (error) {
        console.log("Error",error)
        toast.error(error.response.data.errors || "Logout fail")
       }
    }
    const remainingtodo=todos.filter((t)=>t.completed===false).length
    return(
        <>
          <div className="bg-gray-100 max-w-lg lg:max-w-xl rounded-lg shadow-lg mx-auto mt-10 sm:max-auto p-6  block ">
            <h1 className="font-semibold text-2xl text-center">Todo</h1>
           <div className="flex mb-4 space-x-2">
               <input  value={newtodo} onChange={(e)=>setnewtodo(e.target.value)} onKeyPress={(e)=>e.key==="Enter" && createTodo(newtodo)} type="text" placeholder="Add a new todo" className="flex-row p-2 border rounded-l-md focus:outline-none w-full" />
               <button onClick={()=>{createTodo(newtodo)}}  className="bg-blue-600 border rounded-md text-white px-4 py-2 hover:bg-blue-800 duration-300">Add</button>
           </div>
           {
            loading?(<div className="text-center justify-center items-center"><span className="text-gray-700 font-semibold text-center justify-center items-center">Loading....</span></div>):error?(<div className="text-center text-red-500 font-semibold">{error}</div>):(
                <ul className="space-y-2">
            {
                todos.map((todo)=>(
                    <li key={todo._id} className="flex items-center justify-between bg-gray-100 rounded-md">
                <div className="flex items-center">
                    <input type="checkbox" checked={todo.completed} onChange={()=>{todostatus(todo._id)}} className="mr-3"/>
                    <span className={`${todo.completed?"line-through text-gray-800 font-semibold":""}`}>{todo.title}</span>
                </div>
                <div>
                    <button onClick={()=>{tododelete(todo._id)}} className="text-red-400 hover:text-red-600 font-semibold">Delete</button>
                </div>
            </li>
                ))
            }
             </ul>
            )
           }

           <p className="text-center text-sm mt-4 text-gray-600">{remainingtodo} Todo remaining</p>
           <button onClick={logout} className="bg-red-500 hover:bg-red-700 duration-500 rounded  text-white shadow-md mt-6 px-4 py-2 mx-auto block">Logouts</button>
          </div>
        </>
    )
}
export default Home