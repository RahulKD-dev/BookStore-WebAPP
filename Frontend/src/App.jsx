import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import './App.css'
import Home from './component/Home/Home'
import Courses from './component/Courses'
import About from './component/About'
import Contact from './component/Contact'
import Signup from './component/Singup'
import { useContext } from 'react'
import { AuthContext } from './component/context/context'
import { Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'


const App = () => {
    const [authUser, setAuthUser] = useContext(AuthContext);
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/courses" element={authUser?<Courses/>:<Navigate to="/signup" />} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
      <Toaster toastOptions={{duration:3000}}/>
      </div>  
  )
}

export default App
