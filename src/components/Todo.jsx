import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { TodoAction } from '../redux/actions/todoAction'

function Todo() {
  const {todo}=useSelector((state)=>state.todos)
  console.log(todo)
  const dispatch=useDispatch()
  useEffect(()=>{
    dispatch(TodoAction())
  },[dispatch])
  return (
    <div>
    {todo && todo.map((todoo)=>{
      return<article>
        <h4>{todoo.id}</h4>
        <h4>{todoo.title}</h4>
        <h4>{todoo.body}</h4>
       
      </article>
    })}
    </div>
  )
}

export default Todo
