
const todoState={
    todo:[]
}
export const todoReducer=((state=todoState,action)=>{
    switch (action.type) {
        case "ToDo":{
            return{
                todo:action.payload
            }
        }
            
 
        default:
       return state
    }
})