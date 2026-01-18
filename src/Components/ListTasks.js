import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import CardTasks from './CardTasks'

const ListTasks = () => {

    const tasks= useSelector(state=> state.tasks)
    const [filterTasks, setFilterTasks] =useState('all')
  return (
    <div>
      <div>
        <button onClick={()=>setFilterTasks('all')}>All</button>
        <button onClick={()=>setFilterTasks('done')}>Done</button>
        <button onClick={()=>setFilterTasks('notdone')}>NotDone</button>
      </div>
       {
        filterTasks=="all"?
        tasks.map((el,i,t)=><CardTasks el={el}/>)
        :
        filterTasks=="done"?
        tasks.filter((el,i,t)=>el.done==true).map((el,i,t)=><CardTasks el={el}/>):
        tasks.filter((el,i,t)=>el.done==false).map((el,i,t)=><CardTasks el={el}/>)

       }
    </div>
  )
}

export default ListTasks
