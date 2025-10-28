import React, { useContext, useEffect, useRef } from 'react'
import { FaPlusSquare } from "react-icons/fa";
import { TiTicket } from "react-icons/ti";
import { Link } from 'react-router-dom'
import Main from '../components/Main'
import AuthContext from '../context/AuthContext'
import { toast } from 'react-toastify'

const Home = () => {  
  const { auth, dispatchAuth } = useContext(AuthContext)
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      if (auth.isSuccess) {
        toast.success(auth.message)
        dispatchAuth({type: "RESET_SUCCESS"})
      }
    }
  } );
  
  return (
    <Main>
      <div className="container">
        <div className="row">
          <div className="offset-md-2 col-md-8">
            <div className="text-container text-center mb-3">
              <h2 className='display-5 fw-semibold'>What do you need help with?</h2>
              <p className='fs-4 fw-semibold text-muted'>Please choose an option below</p>
            </div>
            <div className="d-flex flex-column gap-2">
              <Link to="/tickets/new" className='border border-2 border-primary btn btn-white text-primary fw-bold py-2'>
                <FaPlusSquare className='mb-1'/> Create New Ticket
              </Link>
              <Link to="/tickets" className='btn btn-primary text-white fw-bold py-2'>
                <TiTicket className='mb-1'/> View My Tickets
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Main>
  )
}

export default Home