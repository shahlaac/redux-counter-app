import { Button } from 'flowbite-react'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrementCounter, incrementByAmount, incrementCounter, reset } from '../redux/CounterSlice'


function Counter() {
  const [amount,setAmount] = useState(0)
    const count = useSelector((state)=>state.counter.count)
    const dispatch = useDispatch()


   const handleSubmition = ()=>{
     if (amount) {
      dispatch(incrementByAmount(+amount))
      
    }else{
      alert("error")

    }
   }

  return (
    <div>
     <div className='row w-full h-full p-50 bg-sky-100 '>
        <p className='text-center text-6xl text-red-700 '>Counter App</p>
        <p className='text-center text-6xl my-4 text-yellow-700 '>{count}</p>

        <div className='flex items-center justify-evenly mb-15'>
            <Button onClick={()=>dispatch(incrementCounter())} className='bg-red-700 rounded-full '>Increment</Button>
        <Button onClick={()=>dispatch(decrementCounter())}  className='bg-red-700 rounded-full '>Decrement</Button>
        <Button  onClick={()=>dispatch(reset())} className='bg-red-700 rounded-full '>Reset</Button></div>

        <div className='flex justify-center  items-center  gap-5' > 
          <input onChange={e=>setAmount(e.target.value)} type="text" placeholder='Enter amount' className='form-control focus:ring-red-500 ring-red-500' />
           <Button  onClick={handleSubmition} className='bg-red-700  '>check</Button>
        </div>
     </div>

    </div>
  )
}

export default Counter
