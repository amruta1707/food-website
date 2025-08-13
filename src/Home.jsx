import React from "react";
import './Home.css';
import { Link } from "react-router-dom";
function Home(){
 return(
     <div className='my-background'>
      <nav className="navbar">
        
        <ul className="nav-list">
          <li> <div className="logo">
        
          <img src="/image/hatima2.png" alt="Logo" />
        <span className="logo-text">RestFood</span>
      </div></li>
          <li><Link to="/" className="nav-link">HOME</Link></li>
          <li><Link to="/cart" className="nav-link">CART</Link></li>
          <li><Link to="/restaurants" className="nav-link">RESTAURANT</Link></li>
          <li><Link to="/orders" className="nav-link">ORDERS</Link></li>
          <li><Link to="/checkout" className="nav-link">CHECKOUT</Link></li>
          <li><Link to="/login" className="nav-link">LOGIN</Link></li>
        </ul>
      </nav>
      <div className="title">
  <h1 className="fast-text">Fast</h1>
  <div className="vertical-text">
    <span>Food</span>
    <span>Delivery</span>
  </div>
  </div>
  <div className="description p">
    <p>Sed ut perspiciatis unde omnis iste natus sit<br/>
      voluptatem accusantium doloremque laudantium</p>
  </div>
  <div>
    <button className="order-button ">Order Now</button>
     <div className="star-rating">
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
     <p className="star-text">5 start rating</p>
     <p className="star-text2">based on  1788 reviews</p>
    
     
  </div>
  
  </div>


    </div>
    
 
  );
}
export default Home;