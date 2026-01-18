import { DELETETASK, DONETASK, HANDLEADD } from "./ActionsTypes"

export const handleAdd=(payload)=>{
    return(
        {
            type: HANDLEADD,
            payload
        }
    )
}
export const doneTask=(payload)=>{
    return(
        {
            type:DONETASK,
            payload

        }
    )
}
export const deleteTask=(payload)=>{
    return(
        {
            type:DELETETASK,
            payload
        }
    )
}