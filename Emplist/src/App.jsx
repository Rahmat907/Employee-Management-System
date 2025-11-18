import { useContext, useEffect, useState } from 'react'
import Work from './work'
import Emdash from './components/Dashboard/employedashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import Login from './components/auth/login'
import { getLocalStorage, setLocalStorage } from './utilis/localstorage'
import { AuthContext } from './context/Authprovider'

function App() {
  const[user, setuser] = useState(null) // yeah main isliya bana kyu mujhe show karna tha ke login ke baad koun sa page open hona chahiye
  const[loggedInUserData,setloggedInUserData] = useState(null) 
  const authdata = useContext(AuthContext) // jo authcontext main maine jo data fetch kiya tha database usko main yeah us kar sakhta hi

  useEffect(()=>{
    
      const loggedInUser = localStorage.getItem('loggedInUser')
      if(loggedInUser){
        const userData = JSON.parse(loggedInUser) // JSON.parse karne se stringfy ko object main badal deyga
        setuser(userData.role);
        setloggedInUserData(userData.data)
      }

    
  },[]);
  // console.log(user);
  

  const handleLogin = (email,password) =>{
    if(email == "admin@example.com" && password == '123'){
      setuser('admin')
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin', data:null}))   
    }else if(authdata){
      const employee = authdata.employees.find((e) => email == e.email && e.password == password);
      if(employee){
      setuser('employee')
      setloggedInUserData(employee)
      localStorage.setItem('loggedInUser',JSON.stringify({role:'employee', data:employee }))
      }   
    }else{
      alert("Invalid Person")
    }
  }
  // connect the database
  // handleLogin('employeegmail.com','123')
  // useEffect(()=>{
  //  setLocalStorage()
  // getLocalStorage()
  // },[])
  return (
    <>
    {!user ? <Login handleLogin={handleLogin} /> : ''}
    {user == 'admin'? <AdminDashboard changeUser ={setuser}/> : (user == 'employee' ? <Emdash changeUser ={setuser} data = {loggedInUserData}/> : null) }
      {/* <Login /> */}
      {/* <Login /> */}
      {/* <Emdash /> */}
      {/* <AdminDashboard /> */}
    </>
  )
}

export default App
