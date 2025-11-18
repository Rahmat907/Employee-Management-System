import React, { useState } from 'react'
import './tk.css'

const AcceptTask = ({data}) => {
  const [status,setStatus] = useState("active")
  // console.log(data.title)
  return (
    <div className='task-card'>
      <div className='txt'>
        <h3 className='hd'>{data.category}</h3>
        <h4 className='he'>{data.date}</h4>
      </div>

      <h2 className='ht'>{data.title}</h2>
      <p className='cnt'>
        {data.description}
      </p>

      <div className='tbtn'>
        {status === "active" && ( 
        <>
          <button  
        onClick={()=> setStatus("Completed")}
        className='cbtn'>Mark as Completed</button>
        <button onClick={()=> setStatus("Failed")} 
        className='scbtn'>Failed</button>
      
      </>
      )}
        

      {status === "Completed" && (<button className='cbtn'>Completed</button>)} 
      {status === "Failed" &&  (<button className='scbtn'>Failed</button>)}
      
       
      </div>
    </div>
  )
}

export default AcceptTask
