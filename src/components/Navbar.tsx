import { NavLink } from "react-router-dom"

export default function Navbar() {
    return (
        <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <NavLink to="/appointments">Wizyty</NavLink>
            <NavLink to="/clients">Klienci</NavLink>
            <NavLink to="/services">Usługi</NavLink>
        </nav>
    );
}