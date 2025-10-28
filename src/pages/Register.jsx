import React, { useEffect } from 'react'
import { useState, useContext } from 'react'
import { toast } from 'react-toastify'
import { LuUserPlus2 } from "react-icons/lu";
import Main from '../components/Main';
import axios from 'axios';
import AuthContext from '../context/AuthContext'
import Spinner from '../components/Spinner'
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const { auth, dispatchAuth } = useContext(AuthContext)
  const initialFormData = {
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  }
  const [formData, setFormData] = useState(initialFormData)

  const { name, email, password, confirmPassword } = formData

  const navigate = useNavigate()

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"))
    if (user) {
      dispatchAuth({type: "SET_USER", payload: user})
    }
  }, [])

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
    if (password !== confirmPassword) {
      toast.error("Password does not match")
    }
    dispatchAuth({type: "START_LOADING"})
    async function registerUser(name, email, password) {
      try {
        const response = await axios.post('https://supportdesk2.vercel.app/api/users', {
          name,
          email,
          password
        }, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        dispatchAuth({type: "STOP_LOADING"})
        const data = response.data;
        localStorage.setItem("user", JSON.stringify(data))
        dispatchAuth({type: "SUCCESS", payload: "Register succesfully"})
        dispatchAuth({type: "REGISTER_USER", payload: data})
        setFormData(initialFormData)
        navigate("/")
      } catch (error) {
        dispatchAuth({type: "ERROR", payload: error.response.data.message})
        dispatchAuth({type: "STOP_LOADING"})
      }
    }

    registerUser(name, email, password)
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
            <h2 className='text-center mb-1 display-3 fw-semibold'>
              <LuUserPlus2 className='mb-2'/> Register
            </h2>
            <p className='text-center mb-3 text-muted fw-semibold'>Please create an account</p>
            <div className="row">
              <div className="offset-1 col-10">
                <form onSubmit={onSubmit} className='vstack gap-3'>
                  <input type="text" name="name" id="name" placeholder='Enter your name' className='form-control' onChange={onChange} value={name} />
                  <input type="email" name="email" id="email" placeholder='Enter your email' className='form-control' onChange={onChange} value={email} />
                  <input type="password" name="password" id="password" placeholder='Enter your password' className='form-control' onChange={onChange} value={password} />
                  <input type="password" name="confirmPassword" id="confirmPassword" placeholder='Confirm password' className='form-control' onChange={onChange} value={confirmPassword} />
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

export default Register