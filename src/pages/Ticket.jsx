import React, { useContext, useEffect, useState } from 'react'
import Main from '../components/Main'
import BackButton from '../components/BackButton'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import AuthContext from '../context/AuthContext'
import TicketContext from '../context/TicketContext'
import Spinner from '../components/Spinner'
import { toast } from 'react-toastify'
import { FaPlus } from "react-icons/fa";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import NoteContext from '../context/NoteContext'
import NoteItem from "../components/NoteItem"

const Ticket = () => {
  const { id } = useParams()
  const { auth } = useContext(AuthContext)
  const { tickets, dispatchTickets } = useContext(TicketContext)
  const { notes, dispatchNotes } = useContext(NoteContext)
  const [show, setShow] = useState(false)
  const [text, setText] = useState("")
  useEffect(() => {
    async function fetchTicketById(id) {
      try {
        const url = `https://supportdesk2.vercel.app/api/tickets/${id}`
        const config = {
          headers: {
            "Authorization": `Bearer ${auth.user.token}`
          }
        }
        
        dispatchTickets({type: "FETCH_TICKET_PENDING"})
        const response = await axios.get(url, config)
        dispatchTickets({type: "FETCH_TICKET_SUCCESS", payload: response.data})
      } catch (error) {
        dispatchTickets({type: "FETCH_TICKET_FAILURE", error})
      }
    }
    fetchTicketById(id)
  }, [])

  useEffect(() => {
    async function fetchNoteOfTicket(ticketId) {
      try {
        const url = `/api/tickets/${ticketId}/notes`
        const config = {
          headers: {
            "Authorization": `Bearer ${auth.user.token}`
          }
        }
        dispatchNotes({type: "FETCH_NOTE_PENDING"})
        const response = await axios.get(url, config)
        dispatchNotes({type: "FETCH_NOTE_SUCCESS", payload: response.data})
      } catch (error) {
        dispatchNotes({type: "FETCH_NOTE_FAILURE", error})
      }
    }
    fetchNoteOfTicket(id)
  }, [])
  
  useEffect(() => {
    if (tickets.isError && tickets.message) {
      toast.error(tickets.message)
    }
    dispatchTickets({type: "RESET"})
  }, [tickets.message, tickets.isError])

  function handleClose() {
    setShow(false)
  }

  function handleShow() {
    setShow(true)
  }

  function onClick() {
    async function closeTicket() {
      const url = `https://supportdesk2.vercel.app/api/tickets/${id}`
      const body = { status: "closed" }
      const config = {
        headers: {
          "Authorization": `Bearer ${auth.user.token}`
        }
      }
      
      try {
        dispatchTickets({type: "FETCH_CLOSE_TICKET_PENDING"})
        const response = await axios.put(url, body ,config)
        dispatchTickets({type: "FETCH_CLOSE_TICKET_SUCCESS", payload: response.data})
      } catch (error) {
        dispatchTickets({type: "FETCH_CLOSE_TICKET_FAILURE", error})
      }
    }
    closeTicket()
  }

  useEffect(() => {
    if (notes.isError && notes.message) {
      toast.error(notes.message)
    }
    dispatchNotes({type: "RESET"})
  }, [notes.message, notes.isError])

  function onSubmit(e) {
    e.preventDefault()
    // fetch api to create a new note
    async function fetchCreateNewNote() {
      try {
        const url = `https://supportdesk2.vercel.app/api/tickets/${id}/notes`
        const body = { text }
        const config = {
          headers: {
            "Authorization": `Bearer ${auth.user.token}`
          }
        }
        
        dispatchNotes({type: "FETCH_CREATE_NOTE_PENDING"})
        const response = await axios.post(url, body, config)
        dispatchNotes({type: "FETCH_CREATE_NOTE_SUCCESS", payload: response.data})
      } catch (error) {
        dispatchNotes({type: "FETCH_CREATE_NOTE_FAILURE", error})
      }
    }
    fetchCreateNewNote()
    setText("")
    setShow(false)
  }

  if (tickets.isLoading || !tickets.ticket || notes.isLoading || !notes.notes) {
    return (
      <div className='overlay'>
        <Spinner/>
      </div>
    )
  }
  return (
    <>
      <Main>
        <div className="container">
          <BackButton url="/tickets"/>
          <div className="d-flex justify-content-between pt-7 mb-3">
            <div>
              <h2 className="fs-2 fw-semibold">TicketID: {tickets.ticket._id}</h2>
              <p className='text-muted mb-1'>Data Submitted: {new Date(tickets.ticket.createdAt).toLocaleString("en-US")}</p>
              <p className='text-muted'>Product: <span className='text-primary fw-bold'>{tickets.ticket.product}</span></p>
            </div>
            <div>
              <div className={`badge fs-6 fw-normal status status-${tickets.ticket.status} px-4 me-5`}>{tickets.ticket.status}</div>
            </div>
          </div>
          <div className='bg-light p-3 rounded-3 mb-3'>
            <h3 className="fs-3">Description of issue</h3>
            <p>{tickets.ticket.description}</p>
          </div>
          <div className="d-grid">
            <button onClick={onClick} className="btn btn-danger text-white">Close</button>
          </div>
        </div>
      </Main>
      <section className='py-3'>
        <div className="container">
          <h4 className="fs-3">Note</h4>
          <button onClick={handleShow} className='btn d-inline-flex align-items-center gap-2 bg-primary text-white px-3 py-2 rounded-3 mb-3' data-bs-toggle="modal" data-bs-target="#addNoteModal">
            <FaPlus /> <span>Add Note</span>
          </button>
          <div className="note-container vstack gap-3">
            { notes.notes && (notes.notes.length == 0 ? <div>There is no note</div> : (
            notes.notes.map(note => (
                <NoteItem key={note._id} note={note}/>
              ))
            ))}
          </div>
        </div>
      </section>
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Note</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form>
            <textarea className='form-control' name="text" id="text" placeholder='Note text' rows={5} value={text} onChange={e => setText(e.target.value)}></textarea>
          </form>          
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={onSubmit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Ticket