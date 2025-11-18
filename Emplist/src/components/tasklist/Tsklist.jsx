import React from 'react'
import './tk.css'
import AcceptTask from './AcceptTask'
import CompleteTaskfor from './CompleteTaskfor'
import FailedTask from './failedTask'
import ActiveTask from './ActiveTask'

const Tsklist = ({data}) => {
  //  console.log(data);
  return (
    <div className='tasklist'>
      {data.tasks.map((element ,idex)=>{
        if(element.newTask){
          // console.log(element)
          return <AcceptTask key={idex} data = {element}/>;
        }

        if(element.active){
          // console.log(element.newTask)
          return  <ActiveTask key={idex} data = {element}/>;
        }

        if(element.failed){
          return <FailedTask key={idex} data = {element}/>;
        }

        if(element.complete){
          return <CompleteTaskfor key={idex} data = {element}/>
        }
        
      })}

      {/* <ActiveTask /> */}
    </div>
  )
}

export default Tsklist
