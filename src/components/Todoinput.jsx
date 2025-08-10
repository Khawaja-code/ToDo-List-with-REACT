import { useRef, useState } from "react";
import { usetodo } from "../context/todocontext";


function Todoinput() {
    const inputref =useRef()
    const [msg ,setmsg] = useState("")
    const {addTodo } = usetodo()
    const add = (e) => {
        e.preventDefault()
        addTodo({msg : msg , check : false})
        inputref.current.value=""        
    }
  return (
    <>
      <form onSubmit={add} className="flex">
        <input type="text" 
        className=" outline-none w-110  rounded-l-lg bg-gray-500 h-9 px-2"
        onChange={(e)=>{
            e.preventDefault()
            setmsg(e.target.value)   
        }}
        ref={inputref}
        />
        <button className=" text-white bg-green-600 w-15 rounded-r h-9">ADD</button>
      </form>
    </>
  );
}

export default Todoinput;
