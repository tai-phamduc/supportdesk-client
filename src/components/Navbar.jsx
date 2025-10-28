import React from 'react'
import { Link } from "react-router-dom"
import { BiLogIn } from "react-icons/bi";
import { LuUserPlus2 } from "react-icons/lu";
import { TbLogout } from "react-icons/tb";
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from "../context/AuthContext"
import { toast } from 'react-toastify'

const Navbar = () => {
  const { auth, dispatchAuth } = useContext(AuthContext)
  const navigate = useNavigate()
  function logOut() {
    localStorage.removeItem("user")
    dispatchAuth({type: "LOG_OUT"})
    navigate("/")
    toast.success("Logout successfully")
  }
  return (
    <nav className='py-1 fs-small'>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <Link to="/" className="text-decoration-none fs-2 text-primary fw-bold kalam-bold mt-2">Support Desk</Link>
          <ul className='d-flex list-unstyled gap-3 mb-0 align-items-center'>
            { auth.user ? (
            <li>
              <button onClick={logOut} className='btn navbar-link d-flex align-items-center gap-1 btn-primary text-white py-2 px-3 rounded-3'>
                <TbLogout /> Logout
              </button>
            </li>
            ) : (
              <>
                <li>
                  <Link to="/account/login" className="navbar-link d-flex align-items-center gap-1">
                    <BiLogIn /> Login
                  </Link>
                </li>
                <li>
                  <Link to="/account/register" className="navbar-link d-flex align-items-center gap-1">
                    <LuUserPlus2 /> Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar