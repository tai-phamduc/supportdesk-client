import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext'
import { TicketProvider } from './context/TicketContext'
import FormNewTicket from './pages/FormNewTicket'
import PrivateRoute from './pages/PrivateRoute'
import Tickets from './pages/Tickets'
import Ticket from './pages/Ticket';
import { NoteProvider } from './context/NoteContext';

function App() {
  return (
    <AuthProvider>
      <TicketProvider>
        <NoteProvider>
          <Router>
            <ToastContainer
              position="bottom-left"
              pauseOnHover={false}
            />
            <Navbar/>
            <Routes>
              <Route path='/' element={<Home/>}></Route>
              <Route path='/account/login' element={<Login/>}></Route>
              <Route path='/account/register' element={<Register/>}></Route>
              <Route path='/tickets/new' element={<PrivateRoute/>}>
                <Route path='/tickets/new' element={<FormNewTicket/>}></Route>
              </Route>
              <Route path='/tickets' element={<PrivateRoute/>}>
                <Route path='/tickets' element={<Tickets/>}></Route>
              </Route>
              <Route path='/tickets/:id' element={<PrivateRoute/>}>
                <Route path='/tickets/:id' element={<Ticket/>}></Route>
              </Route>
            </Routes>
          </Router>
        </NoteProvider>
      </TicketProvider>
    </AuthProvider>
  );
}

export default App;
