import React from 'react'
import { useNavigate } from 'react-router-dom'

const Menubar = ({ toggleSidebar }) => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
            <div className="container-fluid d-flex justify-content-between">
                <button className="btn btn-primary" id="sidebarToggle" onClick={toggleSidebar}>
                    <i className='bi bi-list'></i>
                </button>
                <button className="btn btn-outline-danger" onClick={logout}>
                    <i className='bi bi-box-arrow-right me-2'></i>Logout
                </button>
            </div>
        </nav>
    )
}

export default Menubar