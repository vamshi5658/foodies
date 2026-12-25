import { Link, NavLink } from 'react-router-dom';
import { assets } from '../../assets/assets';
import './menubar.css';
import { useContext } from 'react';
import { StoreContext } from '../../context/storeContext.jsx';
import { useNavigate } from 'react-router-dom';

const Menubar = () => {
  const { quantities,token,setToken} = useContext(StoreContext);
  const uniqueItems=Object.values(quantities).filter(qty=>qty>0).length;
  const navigate = useNavigate();
  const logout=()=>{
    localStorage.removeItem("token");
    setToken("");
    navigate("/")
  };
  return (
    <div>
       <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container">
    <img src={assets.logo} alt="" height={30} width={50} className='logo'/>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} to="/" end>Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} to="/explore">Explore</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'} to="/contact">Contact Us</NavLink>
        </li>
        </ul>
        <div className="d-flex align-items-center gap-4">
           <Link to='/cart'>
            <div className="position-relative">
                <img src={assets.cart} alt="Shopping cart" height={50} width={50}/>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">{uniqueItems}</span>
            </div>
            </Link>
        </div>
        {
          !token?
          <>
              <button className='btn btn-outline-primary' onClick={() => navigate('/login')}>Login</button>
              <button className='btn btn-outline-success' onClick={() => navigate('/register')}>Register</button>
          </>:<div className="dropdown">
            <button
              className="btn btn-link dropdown-toggle text-decoration-none text-dark"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Account
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><Link className="dropdown-item" to="/order">Orders</Link></li>
              <li><button className="dropdown-item" type="button" onClick={logout}>Logout</button></li>
            </ul>
          </div>
        }
    </div>
  </div>
  </nav>
   </div>
  )
}

export default Menubar