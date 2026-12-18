import express from "express"
import { creatTodo,getTodos,updatetodo ,deletetodo} from "../CONTOLLER/todo.js"
import { authorization } from "../Middleware/authoriz.js";

const router=express.Router()

router.post("/create",authorization,creatTodo);
router.get("/fetch",authorization,getTodos);
router.put("/update/:id",authorization,updatetodo);
router.delete("/delete/:id",authorization,deletetodo);


export default router