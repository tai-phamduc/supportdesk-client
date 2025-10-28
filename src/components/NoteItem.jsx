import React, { useContext } from 'react'
import AuthContext from '../context/AuthContext'

const NoteItem = ({ note }) => {
  const { auth } = useContext(AuthContext)
  return (
    <div className='d-flex justify-content-between bg-light p-3 rounded-3'>
      <div>
        <h5 className="fw-bold">Note from { note.isStaff ? "Staff": auth.user.name}</h5>
        <p>{note.text}</p>
      </div>
      <div>
        { new Date(note.createdAt).toLocaleString("en-US") }
      </div>
    </div>
  )
}

export default NoteItem