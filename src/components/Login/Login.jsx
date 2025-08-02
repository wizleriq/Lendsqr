import React from 'react'
import '../Login/login.scss';
import Access from '../img/Access.png'
import Lendsqr from '../img/Lendsqr.png'
import { Link } from 'react-router-dom';
import Dashboard from '../Dashboard/Dashboard';
// import Signin from '../Signin/signin'

const Login = () => {
  const handclick =()=>{
    alert('Login Successful')
  }
  return (
    <div className='big '>
      <div className='main'> 
      {/* <div className='photo '> */}
       <div className='lendsqr'>
      <img src={Lendsqr} alt="" className='mx-0 lg:object-cover'/>
      </div>

      <div className='imgg'>
      <img src={Access} alt="" className='mx-0 lg:object-cover'/>
      </div>
      </div>
      <div className='login'>
        {/* <div className='wel'> */}
        <div className='wel mt-44'>
        <h1 className='header'>Welcome!</h1>
        <h4 className='sub'>Enter datails to login</h4>

        <div className=''>
          <form action="" className='form'>
            <input type="text" name="" id="" className='inp' placeholder='Email' required /><br />
            <input type="text" className='inpt' placeholder='Password' required />
            <div className='flex justify-between  w-60 '>
            <p className='password'>FORGOT PASSWORD?</p>
            {/* <Link to='/Signin'><p className='pass'>SIGN IN</p></Link> */}
            </div>
            
            {/* <Link to={Dashboard}><button className='log' onClick={handclick}>LOGIN</button></Link> */}
            <Link to='/'><button>LOGIN</button></Link>
          </form>
        </div>
      </div>
          
        </div>
        
        
      
    </div>
  )
}

export default Login
