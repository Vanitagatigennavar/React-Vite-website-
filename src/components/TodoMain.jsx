import react, { useState } from "react";
import TodoInput from "./TodoInput";
import TodoFilterList from "./TodoFileterList";
import TodoList from "./TodoList";

const TodoMain=()=>{
    const[TodoMain,setTodoMain]=useState([]);
const [filter,setFilter]=useState("all")
    const addTodoList=(addText)=>{
if(!addText.trim())return;
const newTodo={
    id:Date.now(),
 text: addText,
completed:false
}
setTodoMain([...TodoMain,newTodo])
    }
 const toggleTodo = (id) => {
    setTodoMain(
      TodoMain.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // DELETE TODO
  const deleteTodo = (id) => {
    setTodoMain(TodoMain.filter((todo) => todo.id !== id));
  };

  // FILTER LOGIC
  const filteredTodos = TodoMain.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });
    return (
        <>
        <div>
            <h1>To do App</h1>
        <div>
<TodoInput onAdd={addTodoList}/>

        </div>
        <div>
            <TodoFilterList filter={filter} setFilter={setFilter} />
        </div>
        <div>
            <TodoList TodoMain={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo}/>
        </div>
        </div>
        </>
    );

};
export default TodoMain;