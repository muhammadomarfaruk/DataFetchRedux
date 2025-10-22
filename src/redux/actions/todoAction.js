
import *as api from "../../api"



export const TodoAction=(()=>{
    return(async(dispatch)=>{
        dispatch({type:"ToDo"})
        try {
            const res=await api.Data()
            dispatch({type:"ToDo",payload:res.data})
        } catch (error) {
            
        }
    })
})