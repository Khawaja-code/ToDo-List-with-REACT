import { useState } from "react";
import { usetodo } from "../context/todocontext";

function Todoitems() {
    const {todo , togglecomplete , removeTodo , editTodo} = usetodo()
    const [readableid ,setreadableid] = useState(null)
    return ( 
        <>
        {todo.map((prev) => {
            const readable = readableid === prev.id
        
      return  (
        <div key={prev.id} className="bg-gray-500 w-125 flex justify-between items-center px-2.5 h-13 rounded-lg">
           <div className="flex gap-2.5">
            <input type="checkbox" 
            checked={prev.check}
            onChange={()=>{togglecomplete(prev.id)}}
           
            />
            <input 
            value={prev.msg}
            type="text" 
            className={`
                ${prev.check ? "line-through text-gray-600 " : "text-white"}
                 ${ !readable || prev.check ? "outline-none"  : "outline border px-2"}
                `}
            readOnly ={!readable}
            onChange={(e)=>{
        
                editTodo(prev.id , e.target.value)
            }}
            />
            </div>
            <div className="flex gap-2.5">
                <button 
                disabled={prev.check}
                    onClick={ 
                    readable 
                ? ()=>setreadableid(null)  
                
               : () => {
                    setreadableid(prev.id)                 
                }
            }
                className="bg-white disabled:opacity-10 cursor-pointer">
                    {!readable || prev.check ? "✏️" : "📁"}</button>
                <div 
                className="bg-white cursor-pointer"
                onClick={()=>{
                    removeTodo(prev.id)
                }}
                >❌</div>
            </div>
        </div>
        )})}
        </>
     )
}

export default Todoitems;