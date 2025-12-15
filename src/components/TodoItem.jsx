import react from "react";
const TodoItem=({todo,onDelete,onToggle})=>{
    console.log("i am coming here",todo,onDelete,onToggle)
return(
    <>
            <li> 
                <span onClick={()=>{onToggle(todo.id)}} style={{
                    textDecoration:todo.completed ? "line-through":"none",
                    cursor:"pointer"
                }}>{todo.text}</span>
            <button onClick={()=>{onDelete(todo.id)}}>X</button>
            </li>
           
    </>
)
}
export default TodoItem;