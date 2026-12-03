import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../../assets/assets';

const Sidebar = ({ SidebarOpen }) => {
  return (
     <div className={`border-end bg-white ${SidebarOpen ? '' : 'd-none'}`} id="sidebar-wrapper">
                <div className="sidebar-heading border-bottom bg-light">
                    <img src={assets.logo} alt="" height={50} width={75}/>
                </div>
                <div className="list-group list-group-flush">
                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/addfood">
                    <i className='bi bi-plus-circle me-2'></i>Addfood</Link>
                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/listfood">
                    <i className='bi bi-list-ul me-2'></i>Listfood</Link>
                    <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/orders">
                    <i className='bi bi-cart me-2'></i>Orders</Link>
                </div>
            </div>
  )
}

export default Sidebar;