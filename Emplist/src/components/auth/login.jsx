import React, { useEffect, useState } from 'react'

const Login = ({handleLogin}) => {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  // console.log(handleLogin);
  // document.title = "Login"
  useEffect(()=>{document.title = "Login"},[])
  const subhandler=(e)=> {
    e.preventDefault()
    console.log("form's Submited")
  
    handleLogin(email,password);
     console.log('Email is' , email);
              console.log('Passward is', password);
              setEmail('');
              setPassword('');
  };
  return (
    <>
      <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-emerald-600 p-20'
        id='bd'>
            <form className='flex flex-col items-center justify-center '
            onSubmit={(e)=>{
              subhandler(e)
            }}> 
                <input required 
                value={email}  // two way binding
                onChange={(e)=>{
                  setEmail(e.target.value);
                  // console.log(e.target.value);
                }}
                className = 'text-white border-2 border-emerald-600 py-3 px-5 rounded-full text-xl outline-none bg-transparent  placeholder:text-grey' type="email" placeholder='Enter your email' style={{ padding: '5px 5px 5px 15px' }}/>
                <input required
                value={password} 
                onChange={(e)=>{
                  setPassword(e.target.value)
                }}
                className = ' text-white border-2 border-emerald-600 py-3 px-5 rounded-full  text-xl  outline-none bg-transparent  placeholder:text-grey ' type="password" placeholder='Enter password' style={{ padding: '5px 5px 5px 15px' }}/>
                <button  className = 'border-none bg-emerald-600 py-3 px-5 rounded-full mt-8 text-xl outline-none   placeholder: text-white '>Log in </button>
            </form>
       
        </div>
      </div>
    </>
  )
}

export default Login
