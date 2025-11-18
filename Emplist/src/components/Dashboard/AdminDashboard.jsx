  import React from 'react'
import'./admin.css'
import Header from '../others/Header'
import Createtsk from '../others/Createtsk'
import Alltask from '../others/Alltask'
  
  const AdminDashboard = (props) => {
      React.useEffect(()=>{document.title = "Admin"},[])

    return (
      <div>
    <Header changeUser ={props.changeUser}/>
    <Createtsk />
    <Alltask />
      </div>
    )
  }
  
  export default AdminDashboard
  