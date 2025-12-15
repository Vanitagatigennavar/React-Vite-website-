import react, { useState } from "react";

const TodoInput=({onAdd})=>{
    const [addText,setaddText]=useState("");
 const handleAdd = () => {
  console.log("Todo added");
   onAdd(addText);
 setaddText("");
};
const handleOnChange=(e)=>{
    console.log("input value onchanging")
    setaddText(e.target.value
    )
}
    return(
<div className="mb-6">
<input
  className="h-[60px] bg-purple-200 border-1 border-black outline-none"
  type="text"
  placeholder="To do Typing...."
  value={addText}
  onChange={handleOnChange}
/>

<button className="h-[60px] bg-red-200 border-1 border-black outline-none"
 type="submit" onClick={handleAdd}>Add The To Do</button>
</div>
    );
};
export default TodoInput;