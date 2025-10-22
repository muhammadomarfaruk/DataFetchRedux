import { combineReducers } from "redux";
import { counterReducer } from "./counterReducer";
import { todoReducer } from "./todoReducer";

export const reducers=combineReducers({
    counter:counterReducer,
    todos:todoReducer
})