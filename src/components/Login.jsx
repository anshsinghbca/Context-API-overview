import React, { useState,useContext } from 'react'
import Usercontext from '../Context/Usercontext'

function Login() {

    const[username,setUsername]=useState("")
    const[phone,setPhone]=useState("")
    const [email,setEmail]=useState("")
    const [pass,setPass]=useState('')
   

    const{setUser}=useContext(Usercontext)


    const handleSubmit=(e)=>{
       e.preventDefault()
       setUser({username,phone,email,pass})

    }
  return (
    <div>
        <h2>Login</h2>
        <input type='text'
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
         placeholder='enter name'/><br></br><br></br>
         

        <input type='text'
         value={phone}
        onChange={(e)=>setPhone(e.target.value)}
         placeholder='Enter phone '/><br></br><br></br>

          <input type='text'
           value={email}
        onChange={(e)=>setEmail(e.target.value)}
           placeholder='Enter  email'/><br></br><br></br>

            <input type='password'
             value={pass}
        onChange={(e)=>setPass(e.target.value)}
            
            placeholder='Enter password'/><br></br><br></br>


            <button onClick={handleSubmit}>
                Submit
            </button>



    </div>
  )
}

export default Login