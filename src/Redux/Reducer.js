import { DELETETASK, DONETASK, HANDLEADD } from "./ActionsTypes"

const initialState={
    tasks :[
        {title:"Go to the Gym", done: false, id: Math.random()},
        {title:"Go to the cinema", done: false, id: Math.random() },
        {title:"Go to the stadium", done: false, id: Math.random() }
        
    ]
}

const Reducer=(state=initialState, action)=>{
    switch (action.type) {
        case HANDLEADD: return {...state , tasks:[...state.tasks, {title: action.payload, done:false, id: Math.random()}]}
        case DONETASK: return {...state, tasks: state.tasks.map((el,i,t)=>el.id==action.payload?{...el, done:!el.done}:el)}
        case DELETETASK: return {...state, tasks: state.tasks.filter((el,i,t)=>el.id!=action.payload)}
        default: return state

    }
}

export default Reducer