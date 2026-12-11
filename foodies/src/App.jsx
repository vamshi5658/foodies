import Menubar from './components/menubar/menubar';
import {Route, Routes} from 'react-router-dom';
import Home from './pages/home/home';
import Explore from './pages/explore/explore';
import Contact from './pages/contact us/contact';
import FoodDetails from './pages/FoodDetails/FoodDetails';
import Cart from './pages/cart/Cart';
import PlaceOrder from './pages/placeOrder/placeOrder';



function App() {

  return (
    <div>
      <Menubar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/explore' element={<Explore />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/food/:id' element={<FoodDetails />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/order' element={<PlaceOrder />}/>
      </Routes>
    </div> 
  )
}

export default App;
