import React from "react";
import TodoItem from "./TodoItem";

const TodoList=({TodoMain,onDelete,onToggle})=>{
    console.log(TodoMain,"TodoMain")
if(TodoMain.length===0){
    return <p>no todos found</p>
}
    return(
     <ul>
        {TodoMain.map((todo)=>(
<TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete}/>
        ))}
        
     </ul>
    )
}
export default TodoList;