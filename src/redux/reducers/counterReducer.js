import { INCREMENT } from "../actions/counterAction";

const counterSate={
    count:1
}
export const counterReducer=((state=counterSate,action)=>{
    switch (action.type) {
        case INCREMENT:{
            return{
                count:state.count + 1
            }
        }
            

    
        default:
         return state
    }
})