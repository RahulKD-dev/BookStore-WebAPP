import { createContext, useState ,useContext} from "react";


// For Auth Context

export const AuthContext = createContext()

export default function AuthProvider({children}){
  const initialAuthUser = localStorage.getItem("Users")
  const [authUser,setAuthUser] = useState (
    initialAuthUser? JSON.parse(initialAuthUser) : undefined
  )
  return <AuthContext.Provider value={[authUser,setAuthUser]}>
    {children}
  </AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
