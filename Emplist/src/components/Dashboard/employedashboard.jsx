import React from 'react'
import Header from '../others/Header'
import './emdash.css'
import Taskbox from '../others/taskbox'
import Tsklist from '../tasklist/Tsklist'
const Emdash = (props) => {
   React.useEffect(()=>{document.title = "Employee"},[])
  // document.title = "Employee"

  return (
    <div className='em'>
      <Header changeUser={props.changeUser} data = {props.data}/>  
    <Taskbox  data = {props.data}/>
    <Tsklist data = {props.data}/>
          </div>
  )
}

export default Emdash
