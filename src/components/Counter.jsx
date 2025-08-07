import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../reduxtoolkit/slices/counterSlice';

const Counter = () => {
    const count = useSelector((state)=> state.counter.count)
    const dispatch = useDispatch();
  return (
    <div>
      <p>Count is : {count}</p>
      <button onClick={()=>{dispatch(increment())}}>+1</button>
      <button onClick={()=>{dispatch(decrement())}}>-1</button>
    </div>
  )
}

export default Counter
