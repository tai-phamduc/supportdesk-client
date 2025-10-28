import { useState, useContext, useEffect } from 'react'
import AuthContext from '../context/AuthContext'
import Spinner from '../components/Spinner'
import { Outlet, Navigate } from 'react-router-dom'

const PrivateRoute = () => {
  const { auth } = useContext(AuthContext)
  const [loggedIn, setLoggedIn] = useState(false)
  const [isCheckingLoggedInUser, setCheckingLoggedInUser] = useState(true)
  
  useEffect(() => {
    function checkLoggedInUser() {
      if (auth.user) {
        setLoggedIn(true)
      } else {
        setLoggedIn(false)
      }
      setCheckingLoggedInUser(false)
    }
    checkLoggedInUser()
  }, [auth.user])
  
  if (isCheckingLoggedInUser) {
    return (
      <div className='overlay'>
        <Spinner/>
      </div>
    )
  }

  return loggedIn ? <Outlet/> : <Navigate to="/account/login"/>
  
}

export default PrivateRoute