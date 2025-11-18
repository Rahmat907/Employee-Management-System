import React from 'react'

const CompleteTaskfor = ({data}) => {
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
        <button className='cbtn'>Completed</button>
      </div>
    </div>
  )
}

export default CompleteTaskfor
