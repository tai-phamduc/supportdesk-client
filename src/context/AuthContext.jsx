import { createContext, useReducer } from "react"

const AuthContext = createContext()

const AuthProvider = ({children}) => {
  // reducers: the functions that take the current state and action as arguments, and return a new state result
  // actions: plain Javascript object that contains information about an event that has ocurred
  function reducer(auth, action) {
    switch(action.type) {
      case "REGISTER_USER":
        return {
          ...auth,
          user: action.payload
        }
      case "START_LOADING":
        return {
          ...auth,
          loading: true
        }
      case "STOP_LOADING":
        return {
          ...auth,
          loading: false
        }
      case "ERROR":
        return {
          ...auth,
          isError: true,
          message: action.payload
        }
      case "SUCCESS":
        return {
          ...auth,
          isSuccess: true,
          message: action.payload
        }
      case "RESET_SUCCESS":
        return {
          ...auth,
          isSuccess: false
        }
      case "RESET_ERROR":
        return {
          ...auth,
          isError: false
        }
      case "SET_USER":
        return {
          ...auth,
          user: action.payload
        }
      case "LOG_OUT":
        return {
          ...auth,
          user: null
        }
      default:
        return auth
    }
  }
  const user = JSON.parse(localStorage.getItem("user"))
  const [auth, dispatchAuth] = useReducer(reducer, {
    user: user ? user : null,
    isSuccess: false,
    isError: false,
    isLoading: false,
    message: ""
  })
  return (
    <AuthContext.Provider value={{auth, dispatchAuth}}>
      {children}
    </AuthContext.Provider>
  )
}

export {AuthProvider}

export default AuthContext