import React from 'react'
import { Link } from "react-router-dom"
import { IoArrowBackCircle } from "react-icons/io5";

const BackButton = ({ url }) => {
  return (
    <Link to={url} className="d-inline-flex align-items-center gap-2 bg-primary text-white py-2 px-3 rounded-3 position-absolute">
      <IoArrowBackCircle/> Back
    </Link>
  )
}

export default BackButton