import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { counterAction } from '../redux/actions/counterAction'

function Counter() {
  const count=useSelector((state)=>state.counter.count)
  console.log(count)
  const dispatch=useDispatch()
  const InHandlar=(()=>{
    dispatch(counterAction())
  })
  return (
    <div>
      <h2>this is counter app</h2>
      <h3>count:{count}</h3>
      <button onClick={InHandlar}>+</button>
    </div>
  )
}

export default Counter

