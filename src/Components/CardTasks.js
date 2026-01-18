import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteTask, doneTask } from '../Redux/Actions'

const CardTasks = ({el}) => {
  const dispatch=useDispatch()
  return (
    <div>
      <h3 className={el.done &&"chateb"}> {el.title}</h3>
      <button onClick={()=>dispatch(doneTask(el.id))}>Done</button>
      <button onClick={()=>dispatch(deleteTask(el.id))} >Delete</button>
    </div>
  )
}

export default CardTasks
