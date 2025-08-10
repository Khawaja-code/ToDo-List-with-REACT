import { TodocontextProvider } from "./context/todocontext";
import { useEffect, useState } from "react";
import Todoinput from "./components/Todoinput"
import Todoitems from "./components/Todoitems";
function App() {
  const [todo, settodo] = useState([]);
  const addTodo = (todo) => {
  if (todo.msg === "") return
    settodo((prev) => [{ id: Date.now() , ...todo }, ...prev]);
  };
  const togglecomplete = (id) => {
    settodo((prev)=> 
    prev.map((todo)=>
    todo.id === id ? {...todo , check : !todo.check} : todo))
  }
  const editTodo = (id , msg) => {
    settodo((prev) => prev.map((todo)=>
    todo.id === id ? {...todo , msg : msg} : todo
    ))
  };
  const removeTodo = (id) => {
    settodo((prev) => prev.filter((todo)=> todo.id !== id))
  };
  useEffect(() => {
  const storedTodos = JSON.parse(localStorage.getItem("todo"));
  if (storedTodos.length > 0) {
    settodo(storedTodos);
  }
}, []);
  useEffect(()=>{
    
    localStorage.setItem("todo" , JSON.stringify(todo))
  },[todo])

return (
  <TodocontextProvider value={{todo , addTodo , editTodo , removeTodo , togglecomplete}}>
  <div className="bg-gray-900 w-screen h-screen flex items-center flex-col gap-5 p-3 text-white">
    <h1 className="font-extrabold text-white">My TODO_LIST</h1>
    <Todoinput />
    <Todoitems todo={todo}/>
  </div>
  </TodocontextProvider>
)
}

export default App;
