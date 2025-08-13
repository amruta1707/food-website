import React from 'react';
import './App.css';
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import { OrderProvider } from './pages/OrderContext';
import Orders from './pages/Orders';
import Restaurants from './pages/Restaurants';
import Checkout from './pages/Checkout';
import Signup from './pages/Signup';
import Check from './pages/Check';
import TrackOrder from './pages/TrackOrder';

const router=createBrowserRouter([
  {
    path:"/",
     element:<Home/>
    
  },
 {
    path:"/cart",
     element:<Cart/>
    
  },
  {
   path :"/orders",
   element :<Orders/>
    
  },
   {
   path :"/restaurants",
   element :<Restaurants/>
    
  },
     {
   path :"/checkout",
   element :<Checkout/>
    
  },
     {
   path :"/signup",
   element :<Signup/>
    
  },
     {
   path :"/check",
   element :<Check/>
    
  },
     {
   path :"/order-tracking",
   element :<TrackOrder/>
    
  },
])


function App() {
  return (
  <OrderProvider>
  <RouterProvider router={router}/>
    </OrderProvider>
  );
}

export default App;
