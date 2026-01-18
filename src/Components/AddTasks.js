import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { handleAdd } from '../Redux/Actions'

const AddTasks = () => {
    const dispatch=useDispatch()
    const [title, setTitle]=useState("")
    const AddTask=()=>{
        if (title === "") {
            alert("thabet rouhek")
        } else {
            dispatch(handleAdd(title))
            setTitle("")
        }
    }
  return (
    <div>
      <input value={title} onChange={(e)=>setTitle(e.target.value)} type='text'/>
      <button onClick={AddTask}> ADD</button>
    </div>
  )
}

export default AddTasks
