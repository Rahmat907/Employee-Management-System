import React, { useContext } from 'react'
import './altsk.css'
import { AuthContext } from '../../context/Authprovider'
const Alltask = ({data}) => {
  const authdata = useContext(AuthContext)
  // console.log(authdata.employees);
  
  return (
    <div className='alo'>
      <div className="ali">
        <h2>Employee Name</h2>
        <h3>NewTask</h3>
        <h5>Active Task</h5>
        <h5>Completed </h5>
        <h5>Failed </h5>
      </div>
      {authdata.employees.map((element ,idx)=>{
        return<div className="ali">
        <h2>{element.firstName}</h2>
        <h3>{element.taskCount.newTask}</h3>
        <h5>{element.taskCount.active}</h5>
        <h5>{element.taskCount.complete}</h5>
        <h5>{element.taskCount.failed}</h5>
      </div>
      })}
      
      {/* <div className="ali" style={{backgroundColor:'blue'}}>
        <h2>Rahmat</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>
      <div className="ali" style={{backgroundColor:'yellow'}}>
        <h2>Rahmat</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>
      <div className="ali" style={{backgroundColor:'green'}}>
        <h2>Rahmat</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>
      <div className="ali" style={{backgroundColor:'pink'}}>
        <h2>Rahmat</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div> */}
    </div>
  )
}

export default Alltask
