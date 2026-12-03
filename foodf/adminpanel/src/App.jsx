import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Sidebar from './components/sidebar/sidebar'
import MenuBar from './components/menubar/menubar'
import AddFood from './pages/addfood/addfood'
import ListFood from './pages/listfood/listfood'
import Orders from './pages/orders/orders'
 import { ToastContainer } from 'react-toastify';

const App = () => {
    const [SidebarOpen, setSidebarOpen] = React.useState(true);
    const toggleSidebar = () => {
        setSidebarOpen(!SidebarOpen);
    }
  return (
    <div className="d-flex" id="wrapper">
      <Sidebar SidebarOpen={SidebarOpen} />
      <div id="page-content-wrapper" className="flex-grow-1">
        <MenuBar toggleSidebar={toggleSidebar} />
        <ToastContainer/>
        <div className="container-fluid">
          <Routes>
            <Route path="/addfood" element={<AddFood />} />
            <Route path="/listfood" element={<ListFood />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/" element={<ListFood />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App