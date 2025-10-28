import React, { useState, useContext, useEffect } from 'react'
import AuthContext from '../context/AuthContext'
import axios from 'axios'
import TicketContext from '../context/TicketContext'
import { toast } from 'react-toastify'
import Spinner from '../components/Spinner'
import Main from '../components/Main'
import { useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'

const FormNewTicket = () => {
  const { auth } = useContext(AuthContext)
  const { tickets, dispatchTickets } = useContext(TicketContext)
  const { ticket, isLoading, isSuccess, isError, message } = tickets
  const initialState = {
    customerName: auth.user.name,
    customerEmail: auth.user.email,
    product: "iPhone",
    description: ""
  }
  const [formData, setFormData] = useState(initialState)
  const { customerName, customerEmail, product, description } = formData
  const navigate = useNavigate()
  function onChange(e) {
    setFormData(prevFormData => ({
      ...prevFormData,
      [e.target.name]: e.target.value
    }))
  }
  async function onSubmit(e) {
    e.preventDefault()
    try {
      const url = "https://supportdesk2.vercel.app/api/tickets"
      const body = {product, description }
      const config = {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth.user.token}`
        }
      }
      dispatchTickets({ type: 'FETCH_CREATE_TICKET_PENDING' });
      const response = await axios.post(url, body, config)
      console.log(response)
      navigate(`/tickets/${response.data._id}`)      
      dispatchTickets({ type: 'FETCH_CREATE_TICKET_SUCCESS', payload: response.data });
    } catch (error) {
      console.log(error)
      dispatchTickets({ type: 'FETCH_CREATE_TICKET_FAILURE', error });
    }
  } 
  useEffect(() => {
    if (isError && message) {
      toast.error(message)
    }
    dispatchTickets({ type: "RESET" })
  }, [isError, message])
  return (
    <Main>
      {
        isLoading && (
          <div className='overlay'>
            <Spinner/>
          </div>
        )
      }
      <div className="container">
        <BackButton url="/"/>
        <div className="text-center mb-3">
          <h2 className="fs-1 fw-semibold">Create New Ticket</h2>
          <p className="fs-3 fs-semibold text-muted">Please fill in the form</p>
        </div>
        <div className="offset-md-3 col-md-6">
          <form onSubmit={onSubmit} className='vstack gap-3'>
            <div>
              <label htmlFor="customerName" className='mb-1'>Customer Name</label>
              <input className='form-control' type="text" name='customerName' id="customerName" value={customerName} disabled/>
            </div>
            <div>
              <label htmlFor="customerEmail" className='mb-1'>Customer Email</label>
              <input className='form-control' type="email" name='customerEmail' id="customerEmail" value={customerEmail} disabled/>
            </div>
            <div>
              <label htmlFor="product" className='mb-1'>Product</label>
              <select name="product" id="product" className="form-select" value={product} onChange={onChange}>
                <option value="iPhone">iPhone</option>
                <option value="iPad">iPad</option>
                <option value="iMac">iMac</option>
                <option value="AirPods">AirPods</option>
              </select>
            </div>
            <div>
              <label htmlFor="description" className='mb-1'>Description</label>
              <textarea className='form-control' name="description" id="description" rows={5} value={description} onChange={onChange}></textarea>
            </div>
            <div className="d-grid">
              <button className="btn btn-primary text-white py-2">Submit</button>
            </div>
          </form>
        </div>
      </div>
    </Main>
  )
}

export default FormNewTicket