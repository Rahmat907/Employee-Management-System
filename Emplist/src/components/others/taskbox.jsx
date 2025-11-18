import React from 'react'
import './tkb.css'
const Taskbox = ({data}) => {
    console.log(data);
    
    const show = ()=>{
        console.log("do litter that functinality");
        
    }
  return (
    <div className='obox'>
        <div onClick={() => show()}
        className='boxes' id='fs'>
            <h2  
            className='ct'>{data.taskCount.newTask}</h2>
            <h3 className='tl'><big>New task</big></h3>
        </div>
        <div className='boxes ' id='sc'>
            <h2 className='ct'>{data.taskCount.complete }</h2>
            <h3 className='tl'><big>Completed Task</big></h3>
        </div>
        <div className='boxes' id='td'>
            <h2 className='ct'>{data.taskCount.active}</h2>
            <h3 className='tl'><big>Accepted Task</big></h3>
        </div>
        <div className='boxes' id='ft'>
            <h2 className='ct'>{data.taskCount.failed}</h2>
            <h3 className='tl'><big>Failed</big></h3>
        </div>
    </div>
  )
}

export default Taskbox 
