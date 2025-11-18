import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage } from '../utilis/localstorage'

export const AuthContext = createContext()
const Authprovider = ({children}) => {
 
    const [userData, setUserData] = useState([])

    useEffect(()=>{   // yeah per data fetch ho raha Local Storage se
        const {employees} = getLocalStorage();
        setUserData({employees } ) // then ham data set kar rahe hai

    },[])    
    
  return (
    <div>
        {/* or userdata ko sabhi children ko de rahe hai */}
        <AuthContext.Provider value = {userData}>    
            {children} 
        </AuthContext.Provider>
    </div>
  )
}

export default Authprovider
