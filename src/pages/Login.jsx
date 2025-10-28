import React, { useContext } from 'react'
import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { BiLogIn } from "react-icons/bi";
import Main from '../components/Main';
import Spinner from '../components/Spinner';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext'
import axios from 'axios';

const Login = () => {
  const initialFormData = {
    email: "",
    password: "",
  }
  const [formData, setFormData] = useState(initialFormData)

  const { email, password } = formData

  const { auth, dispatchAuth } = useContext(AuthContext)

  const navigate = useNavigate()

  function onChange(e) {
    setFormData(prevFormData => {
      return {
        ...prevFormData,
        [e.target.name]: e.target.value
      }
    })
  }

  function onSubmit(e) {
    e.preventDefault()
    loginUser(email, password)
    async function loginUser(email, password) {
      try {
        dispatchAuth({type: "START_LOADING"})
        const response = await axios.post('https://supportdesk2.vercel.app/api/users/login', {
          email,
          password
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        dispatchAuth({type: "STOP_LOADING"})
        console.log(response)
        const data = response.data;
          localStorage.setItem("user", JSON.stringify(data))
        dispatchAuth({type: "SUCCESS", payload: "Register succesfully"})
        dispatchAuth({type: "REGISTER_USER", payload: data})
        setFormData(initialFormData)
        navigate("/")
      } catch (error) {
        console.log(error)
        dispatchAuth({type: "ERROR", payload: error.response.data.message})
        dispatchAuth({type: "STOP_LOADING"})
      }
    }
  }

  useEffect(() => {
    if (auth.isError) {
      toast.error(auth.message)
      dispatchAuth({type: "RESET_ERROR"})
    }
  }, [auth.isError])
  
  return (
    <Main>
      { auth.isLoading && (
        <div className="overlay">
          <Spinner/>
        </div>
      )}
      <div className="container">
        <div className="row">
          <div className="offset-md-3 col-md-6">
            <h2 className='text-center mb-2 display-3 fw-semibold'>
              <BiLogIn className='mb-1'/> Login
            </h2>
            <p className='text-center mb-3 text-muted fw-semibold'>Please login to get support</p>
            <div className="row">
              <div className="offset-1 col-10">
                <form onSubmit={onSubmit} className='vstack gap-3'>
                  <input type="email" name="email" id="email" placeholder='Enter your email' className='form-control' onChange={onChange} value={email} />
                  <input type="password" name="password" id="password" placeholder='Enter your password' className='form-control' onChange={onChange} value={password} />
                  <div className="d-grid">
                    <button className="btn btn-primary text-white">Submit</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Main>
  )
}

export default Login