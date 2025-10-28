import React, { useContext, useEffect } from 'react'
import Main from '../components/Main'
import BackButton from '../components/BackButton'
import TicketContext from '../context/TicketContext'
import axios from 'axios'
import AuthContext from '../context/AuthContext'
import Spinner from '../components/Spinner'
import { Link } from 'react-router-dom'

const Tickets = () => {
  const { auth } = useContext(AuthContext)
  const { tickets, dispatchTickets } = useContext(TicketContext)

  useEffect(() => {
    // fetch the tickets from the database
    async function fetchTickets() {
      const url = "https://supportdesk2.vercel.app/api/tickets"
      const config = {
        headers: {
          "Authorization": `Bearer ${auth.user.token}`
        }
      }
      try {
        dispatchTickets({type: "FETCH_TICKETS_PENDNG"})
        const response = await axios.get(url, config)
        dispatchTickets({type: "FETCH_TICKETS_SUCCESS", payload: response.data})
        console.log(response.data)
      } catch (error) {
        dispatchTickets({type: "FETCH_TICKETS_FAILURE", error})
      }
    }
    fetchTickets()
  }, [])

  if (tickets.isLoading) {
    return (
      <div className='overlay'>
        <Spinner/>
      </div>
    )
  }

  return (
    <Main>
      <div className="container">
        <BackButton url="/"/>
        <h2 className='text-center display-4 fw-semibold mb-3'>Tickets</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Product</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {
              (tickets.tickets && tickets.tickets.length !== 0) ?
                tickets.tickets.map(ticket => (
                  <tr key={ticket._id}>
                    <td>{new Date(ticket.createdAt).toLocaleString("en-US")}</td>
                    <td>{ticket.product}</td>
                    <td>
                      <div className={`badge fw-normal status status-${ticket.status}`}>{ticket.status}</div>
                    </td>
                    <td>
                      <Link to={`/tickets/${ticket._id}`} className='btn btn-primary text-white'>View</Link>
                    </td>
                  </tr>
                ))
              : (
                <tr>
                  <td>You currrently have no tickets</td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>
    </Main>
  )
}

export default Tickets