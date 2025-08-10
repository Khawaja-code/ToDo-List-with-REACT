import { useContext } from "react";
import { createContext } from "react";

export const Todocontext = createContext([
    {
        id : 1 ,
        msg : "my msg" ,
        checked : false
    }
])

export const TodocontextProvider = Todocontext.Provider
export const usetodo = () => {
    return useContext(Todocontext)
}
