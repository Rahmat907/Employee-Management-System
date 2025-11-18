import React, { useState } from 'react'
import './header.css'

const Header = (props) => {
  // const [username , setUsername] = useState('')
 const logoutUser = ()=>{
  localStorage.setItem('loggedInUser','')
  // window.location.reload()
  // console.log(props.changeUser);
  props.changeUser('')
  
 }
  return (
    <div className='head' >
        <h1 className='fl'>Hello <br /> <span className='nm'>{props.data?.firstName || 'Admin'}✌</span></h1>
        <button onClick={logoutUser} 
        className='btn'>Log Out</button>
    </div>
  )
}

export default Header
