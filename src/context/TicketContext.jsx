import { createContext, useReducer } from "react"

const TicketContext = createContext()

const TicketProvider = ({ children }) => {
  
  const initialState = {
    tickets: [],
    ticket: null,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""    
  }
  function reducer(state, action) {
    switch (action.type) {
      case "FETCH_CREATE_TICKET_PENDING":
        return {
          ...state,
          isLoading: true,
          error: null,
          isSuccess: false,
          isError: false
        }
      case "FETCH_CREATE_TICKET_SUCCESS":
        return {
          ...state,
          isLoading: false,
          ticket: action.payload,
          message: "Successfully create a ticket",
          isSuccess: true,
          error: null,
        }
      case "FETCH_CREATE_TICKET_FAILURE":
        return {
          ...state,
          isLoading: false,
          isSuccess: false,
          isError: true,
          message: action.error.response.data.message
        }
      case "RESET":
        return {
          ...state,
          isLoading: false,
          isSuccess: false,
          isError: false,
          message: ""
        }
      case "FETCH_TICKETS_PENDNG":
        return {
          ...state,
          isLoading: true,
          error: null,
          isSuccess: false,
          isError: false
        }
      case "FETCH_TICKETS_SUCCESS":
        return {
          ...state,
          isLoading: false,
          tickets: action.payload,
          isSuccess: true,
          error: null,
        }
      case "FETCH_TICKETS_FAILURE":
        return {
          ...state,
          isLoading: false,
          isSuccess: false,
          isError: true,
          message: action.error.response.data.message || "Fail"
        }
      case "FETCH_TICKET_PENDING":
        return {
          ...state,
          isLoading: true,
          error: null,
          isSuccess: false,
          isError: false
        }
      case "FETCH_TICKET_SUCCESS":
        return {
          ...state,
          isLoading: false,
          ticket: action.payload,
          isSuccess: true,
          error: null,
        }
      case "FETCH_TICKET_FAILURE":
        return {
          ...state,
          isLoading: false,
          isSuccess: false,
          isError: true,
          message: action.error.response.data.message || "Fail"
        }
      case "FETCH_CLOSE_TICKET_PENDING":
        return {
          ...state,
          isLoading: true,
          error: null,
          isSuccess: false,
          isError: false
        }
      case "FETCH_CLOSE_TICKET_SUCCESS":
        return {
          ...state,
          ticket: action.payload,
          isLoading: false,
          error: null,
          isSuccess: true,
          isError: false
        }
      case "FETCH_CLOSE_TICKET_FAILURE":
        return {
          ...state,
          isLoading: false,
          isSuccess: false,
          isError: true,
          message: action.error.response.data.message || "Fail"
        }
      default:
        return state
    }
  }
  const [tickets, dispatchTickets] = useReducer(reducer, initialState)
  return (
    <TicketContext.Provider value={{ tickets, dispatchTickets }}>
      {children}
    </TicketContext.Provider>
  )
}

export { TicketProvider }

export default TicketContext