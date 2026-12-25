import Menubar from './components/menubar/menubar';
import {Route, Routes} from 'react-router-dom';
import Home from './pages/home/home';
import Explore from './pages/explore/explore';
import Contact from './pages/contact us/contact';
import FoodDetails from './pages/FoodDetails/FoodDetails';
import Cart from './pages/cart/Cart';
import PlaceOrder from './pages/placeOrder/placeOrder';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import { ToastContainer} from 'react-toastify';


function App() {

  return (
    <div>
      <Menubar />
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/explore' element={<Explore />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/food/:id' element={<FoodDetails />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/order' element={<PlaceOrder />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/register' element={<Register />}/>
      </Routes>
    </div> 
  )
}

export default App;
