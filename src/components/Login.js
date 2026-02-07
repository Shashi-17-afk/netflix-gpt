import React, { useState } from 'react'
import Header from './Header'

const Login = () => {
  const [isSignInForm , setSignInForm] = useState(true)
  const toggleSignIn = () => {
    setSignInForm(!isSignInForm);
  }

  return (
    <div>
        <Header/>
        <div className='absolute'>
            <img src='https://www.get-licensed.co.uk/get-daily/wp-content/uploads/2019/08/apps.55787.9007199266246365.687a10a8-4c4a-4a47-8ec5-a95f70d8852d.jpg'/>
        </div>
        <form className='w-3/12 p-12 absolute m-36 mx-auto right-0 left-0 bg-black text-white bg-opacity-70' >
          <h1 className='font-bold text-3xl m-2'>{isSignInForm ? "Sign In" : "Sign Up"}</h1>
          {!isSignInForm && <input type='text' placeholder='Enter Name' className='p-2 m-2 w-full bg-gray-700'/>} 
          <input type='email' placeholder='Email Address' className='p-2 m-2 w-full bg-gray-700'/>
          <input type='password' placeholder='"Enter Password' className='p-2 m-2 w-full bg-gray-700'/>
          <button className='p-2 m-2 bg-red-700 w-full rounded-lg'>{isSignInForm ? "Sign In" : "Sign Up"}</button>

          <p className='p-2 cursor-pointer' onClick={toggleSignIn}>{isSignInForm ? "New to Neflix? Sign In" : "Already Registered? Sign In"}</p>
        </form>
    </div>
  )
}

export default Login