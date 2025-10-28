import { createContext, useReducer } from "react"

const NoteContext = createContext()

const NoteProvider = ({ children }) => {
  const initialState = {
    notes: null,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
  }
  function reducer(state, action) {
    switch (action.type) {
      case "FETCH_NOTE_PENDING":
        return {
          ...state,
          isLoading: true
        }
      case "FETCH_NOTE_SUCCESS":
        return {
          ...state,
          notes: action.payload,
          isSuccess: true,
          isLoading: false
        }
      case "FETCH_NOTE_FAILURE":
        return {
          ...state,
          isError: true,
          message: action.error.response.data.message || "Failed to fetch notes"
        }
      case "FETCH_CREATE_NOTE_PENDING":
        return {
          ...state,
          isLoading: true
        }
      case "FETCH_CREATE_NOTE_SUCCESS":
        return {
          ...state,
          notes: [...(state.notes), action.payload],
          isSuccess: true,
          isLoading: false
        }
      case "FETCH_CREATE_NOTE_FAILURE":
        return {
          ...state,
          isError: true,
          message: action.error.response.data.message || "Failed to fetch notes"
        }
      case "RESET":
        return {
          ...state,
          isLoading: false,
          isError: false,
          isSuccess: false,
          message: ""
        }
      default:
        return state
    }
  }
  const [notes, dispatchNotes] = useReducer(reducer, initialState)
  return (
    <NoteContext.Provider value={{notes, dispatchNotes}}>
      {children}
    </NoteContext.Provider>
  )
}

export { NoteProvider }

export default NoteContext