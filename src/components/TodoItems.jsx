import React from 'react'
import { FaCheck,FaTrash,FaRegCircle} from 'react-icons/fa'

const TodoItems = ({text, id, isComplete,deleteTodo,toggle}) => {
  return (
    <div className='flex items-center my-3 gap-2'> 
    <div onClick={()=>{toggle(id)}} className='flex flex-1 items-center cursor-pointer'>
<h1 className='text-green-800'>{isComplete ? <FaCheck/>:<FaRegCircle/>}</h1>
<p className={`text-slate-700 ml-4 text-[17px] decoration-slate-700 ${isComplete ? "line-through" : ""}`} > {text}</p>
    </div>
    <h1 onClick={()=>{deleteTodo(id)}} className='cursor-pointer hover:text-red-600'><FaTrash/></h1>
    </div>
  )
}

export default TodoItems