import Appointments from "./Appointment/Appointments.jsx"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Services from "./Services/Services"


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/appointments/:id" element={<h2>Wizyta szczegóły</h2>} />
        <Route path="/clients" element={<h2>Klienci</h2>} />
        <Route path="/clients/:id" element={<h2>Klient szczegóły</h2>} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<h2>Usługa szczegóły</h2>} />
        <Route path="/*" element={<h2>404 — Nie znaleziono strony</h2>} />
      </Routes>
    </BrowserRouter>
  )
}