import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState(0)

  return (
    <>
    
    <div className='w-full h-screen duration-500'
    style={{backgroundColor:color}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
       <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
        <button onClick={()=> setColor("red")}
         className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor:"red"}}>Red</button>

        <button onClick={()=> setColor("Green")}
       
         className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor:"Green"}}>Green</button>

        <button 
         onClick={()=> setColor("Yellow")}
        className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor:"Yellow"}}>Yellow</button>

  
        <button  onClick={()=> setColor("Blue")}
        className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor:"Blue"}}>Blue</button>

           <button  onClick={()=> setColor("violet")}
        className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor:"violet"}}>violet</button>

           <button  onClick={()=> setColor("orange")}
        className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor:"orange"}}>orange</button>

          <button  onClick={()=> setColor("skyblue")}
        className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor:"skyblue"}}>skyblue</button>

        <button  onClick={()=> setColor("black")}
        className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor:"black"}}>black</button>

        
        <button  onClick={()=> setColor("purple")}
        className='outline-none px-4 py-1 rounded-full  text-white shadow-lg' style={{backgroundColor:"purple"}}>purple</button>
       </div>
      </div>
    </div>
  
    
   
    </>
  )
}

export default App
