import React, { useRef } from 'react'
import { useReducer } from 'react'

function App() {
  const Name=useRef(null)
  const lName=useRef(null)
  const email=useRef(null)
  const pass=useRef(null)
  const handle=(event)=>{
    event.preventDefault()
    console.log(Name.current.value);
    console.log(lName.current.value);
    console.log(email.current.value);
    console.log(pass.current.value);
    
  }
  return (
    <form onSubmit={handle} action="">
      <input className='border-3 mr-2' ref={Name} type="text" placeholder='Name' />
      <input className='border-3 mr-2' ref={lName} type="text" placeholder='LastName' />
      <input className='border-3 mr-2' ref={email} type="text" placeholder='E-mail' />
      <input className='border-3 mr-2' ref={pass} type="password" placeholder='Password' />
      <input className='font-bold border-4 rounded-lg active:scale-90' type="submit" />
    </form>
  )
}

export default App