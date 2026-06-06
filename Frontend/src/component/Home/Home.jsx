import { useState } from 'react'
import Navbar from '../Navbar'
import Banner from '../Banner'
import Footer from '../Footer'
import FreeBook from '../FreeBook'



const Home = () => {
  const [loginData,setLoginData] = useState("")
  const LoginCredential = (data) => {
    setLoginData(data)
  }
  return (
    <div className=" md:px-20 px-2" >
      <Navbar LoginData = {loginData}/>
      <Banner ChildDataSend={LoginCredential}/>
      <FreeBook/>
      <Footer/>
    </div>
  )
}

export default Home
