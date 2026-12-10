import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { assets } from '../../assets/assets'

const linkClass = ({ isActive }) =>
    `list-group-item list-group-item-action p-3 ${isActive ? 'active' : 'list-group-item-light'}`;

const Sidebar = ({ sidebarVisible }) => {
    return (
        <div className={`border-end bg-white ${sidebarVisible ? '' : 'd-none'}`} id="sidebar-wrapper">
            <div className="sidebar-heading border-bottom bg-light">
                <Link to="/list">
                    <img src={assets.logo} alt="Home" height={48} width={48}/>
                </Link>
            </div>
            <div className="list-group list-group-flush">
                <NavLink className={linkClass} to="/add">
                    <i className='bi bi-plus-circle me-2'></i>Add Food
                </NavLink>
                <NavLink className={linkClass} to="/list">
                    <i className='bi bi-list-ul me-2'></i>List Food
                </NavLink>
                <NavLink className={linkClass} to="/orders">
                    <i className='bi bi-cart me-2'></i>Orders
                </NavLink>
            </div>
        </div>
    )
}

export default Sidebar