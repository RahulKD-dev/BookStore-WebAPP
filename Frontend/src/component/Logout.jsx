import React from 'react'
import { useAuth } from './context/context'
import toast from "react-hot-toast"
export default function Logout() {
  const [authUser,setAuthUser] = useAuth()
  const handleLogout = () => {
    try{
      setAuthUser(...authUser,user = null)
    }
    catch(error){
      console.log(error)
    }
    localStorage.removeItem("Users")
    toast.success("Logout Successfully")
    
    window.location.reload()
  }
  return (
    <div>
      <button  className="outline-0 rounded-2xl p-1 bg-gray-300 dark:outline-1 text-black"
      onClick={handleLogout}
      >Logout</button>
    </div>
  )
}
