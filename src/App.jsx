import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const namelist=["thyda","vuthy","Phally"];
  const buttonStyle ={
    background:'blue',
    color:'white',
    padding:'10px 20px',
    borderRadius:'5px',
    border:'none',
    cursor:'pointer'
  };
  
  return (
    
    <>
    <button style={buttonStyle}>Click Me</button>
    <button  className='btn'>Click hrer</button>
      <ul>
      {namelist.map((name,index)=>(
        <li key={index}>{name}</li>
      ))}
    </ul>


      
    </>
  )
}

export default App
