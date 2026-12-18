import todo from "../MODEL/todo.js";


export const creatTodo=async(req,res)=>{
    try {
        const {title,completed}=req.body;
        const todocreated=await todo.create({
            title,
            completed,
            user:req.user._id    /// associated to login user
        })
        res.status(200).json({
            message:"todo is created",
            todocreated
        })
    } catch (error) {
        res.status(400).json({
            errors:error.message
        })
    }
}

export const getTodos=async(req,res)=>{
    try {
        const todos=await todo.find({user:req.user._id});  // fetch todos which is login
        res.status(200).json({
            message:"todos fetch successfully",
            todos
        })
    } catch (error) {
        res.status(404).json({
            message:error.message
        })
    }
}

export const updatetodo=async(req,res)=>{
    try {
         const {title,completed}=req.body;
         const {id}=req.params;
         const todoexist=await todo.findByIdAndUpdate(
            id,{
                title,
                completed
            },{
                new:true
            }  
         )
         res.status(200).json({
            message:"succesfuly updated",
            todoexist
         })
    } catch (error) {
        res.status(400).json({
            message:error
        })
    }
}
export const deletetodo=async(req,res)=>{
    try {
        const {id}=req.params
        const todoexiste=await todo.findByIdAndDelete(id);

        if(!todoexiste){
            return res.status(404).json({
                message:"todo is not found"
            })
        }
        res.status(200).json({
            message:"sucessfuly delete"
        })
    } catch (error) {
        res.status(400).json({
            message:error
        })
    }
}