import React, { useState } from 'react'
import { FaTrash } from "react-icons/fa";

function Home() {
  const [todos,setTodos] = useState([])
  const [input, setInput] = useState('')

  const add=()=>{
    if(input.trim()){
      setTodos([...todos,input.trim()])
      setInput('')
    }
  }
  const sil=(i)=>{
    setTodos(todos.filter((x,index)=>index!==i))
  }
  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg">
          <h1 className="text-3xl font-bold text-center mb-6">
            To Do List
          </h1>

          <div className="flex gap-2 mb-6">
            <input
            value={input} onChange={(e)=>setInput(e.target.value)}
            onKeyDown={(e)=>e.key==='Enter' && add()}
              type="text"
              placeholder="Elavə et..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={add}
             className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
              Əlavə et
            </button>
          </div>

          <ul className="space-y-3">
            {todos.map((item,i)=>
              <li key={i} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border">
              <span>{item}</span>
              <button onClick={()=>sil(i)} className="text-red-500 hover:text-red-700">
                <FaTrash />
              </button>
            </li>
            )}

          </ul>
        </div>
      </div>
    </>
  )
}

export default Home
