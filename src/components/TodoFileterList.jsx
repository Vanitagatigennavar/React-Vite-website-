import React from "react";

const TodoFilterList=({filter,setFilter})=>{
    
    return(
        <>
        <button onClick={()=>setFilter("all")} disabled={filter === "all"}>All</button><button onClick={()=>setFilter("completed")} disabled={filter==="completed"}>Completed</button><button onClick={()=>setFilter("pending")} disabled={filter==="pending"}>Pending</button>
        </>
    )
}
export default TodoFilterList;