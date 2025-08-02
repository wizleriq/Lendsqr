import React, { useState } from 'react'
import Lady2 from '../img/Lady2.jpeg'
import { Link } from 'react-router-dom';
import axios from 'axios'

const Signin = () =>{
  const [firstName, setFirstName] = useState()
  const [lastName, setLastName] = useState()
  const [email, setEmail] =useState()
  const [password, setPassword] =useState ()

  const handleSubmit = (e)=>{
    e.preventDefault() 
    axios.post("http://localhost:3000/login", {firstName, lastName, email, password})
    .then(result => console.log(result))
    .catch(err=> console.log(err))
  }
return (
  <div>
    <div className=' flex items-center justify-center text-center mt-36 mb-36 mx-36 h-auto'>
    <div className='h-3/5 w-4/5 bg-red-500'>
      <img src={Lady2} alt="" className='mx-0 lg:object-cover w-96'/>
      </div>
      <form action='' className='bg-green-600 h-screen' onSubmit={handleSubmit}>
        <h3>SIGN UP</h3>
        <div className='mb-3'>
        <label htmlFor="">First Name</label>
        <input type='text' id='' className='Bg-red-500' Placeholder='First Name' onChange={(e) => setFirstName(e.target.value)} />
        </div>
        <div className='mb-3'>
        <label htmlFor="">Last Name</label>
        <input type='text' id='' className='Bg-red-500' Placeholder='Last Name'  onChange={(e) => setLastName(e.target.value)} />
        </div>
        <div className='mb-3'>
        <label htmlFor="">E-mail</label>
        <input type='text' id='' className='Bg-red-500' Placeholder='E-Mail' onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className='mb-3'>
        <label htmlFor="">Password</label>
        <input type='text' id='' className='Bg-red-500' Placeholder='Password'  onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button>Sign Up</button>
        

      </form>
    </div>
  </div>
)
}

export default Signin