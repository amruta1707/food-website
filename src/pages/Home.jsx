import React from "react";
import './Home.css';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import Footer from "./Footer";
function Home(){
   const dishImages = [
    "/image/burg.jpg",
    "/image/chicn.jpg",
    "/image/piza.jpg",
    "/image/rolls.jpg",
    "/image/fala.jpg",
    "/image/pasta.jpg",
    "/image/sushi.jpg",
    "/image/dhok.jpg",
    "/image/supy.jpg",
    "/image/taco.jpg",

   
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 4, // Show 4 dishes at a time
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 }
      }
    ]
  };

 return(
     <>
  <nav className="navbar">
    <ul className="nav-list">
   <li>
 <div className="logo-container">
  <img src="/image/hat2.png" alt="Logo" className="logo" />
  <span className="logo-text">RestFood</span>
</div>

</li>
      <li><Link to="/" className="nav-link"><button className="nav-button">HOME</button></Link></li>
      <li><Link to="/cart" className="nav-link"><button className="nav-button">Menu</button></Link></li>
      <li><Link to="/orders" className="nav-link"><button className="nav-button">Cart</button></Link></li>
      <li><Link to="/restaurants" className="nav-link"><button className="nav-button">Contact</button></Link></li>
      <li><Link to="/checkout" className="nav-link"><button className="nav-button">Login</button></Link></li>
    
    </ul>
  </nav>

  {/* Background section with image and content */}
  <div className="my-background">
    <div className="title">
      <h1 className="fast-text">Fast</h1>
      <div className="vertical-text">
        <span>Food</span>
        <span>Delivery</span>
      </div>
    </div>

    <div className="description">
      <p>
        Sed ut perspiciatis unde omnis iste natus sit<br />
        voluptatem accusantium doloremque laudantium
      </p>
    </div>

    <div>
      <Link to="/cart">
      <button className="order-button">Order Now</button>
       </Link>
      <div className="star-rating">
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <p className="star-text">5 star rating</p>
        <p className="star-text2">based on 1788 reviews</p>
      </div>
    </div>
   </div>
 <div className="background2">
  <div className="header-content">
    <img src="/image/leaf2.png" className="leaf" alt="Leaf" />
    <span className="fast-text2">OUR SPECIAL DISHES</span>
  </div>

  {/* Dish image slider */}
  <div className="dish-slider-container">
    <Slider {...settings}>
      {dishImages.map((img, index) => (
        <div key={index} className="dish-slide">
          <img src={img} alt={`Dish ${index + 1}`} className="dish-image" />
        </div>
      ))}
    </Slider>
  </div>
 <div className="mind-section">
  <div className="mind-row">
    <p className="p1">What's on your mind?</p>
    <Link to="/cart">
      <button className="inline-button">Menu</button>
    </Link>
  </div>


  <div className="image-row">
    <div className="image-box">
    <Link to="/cart">
      <img src="public/image/bir1.ico" className="image1" alt="Biryani" />
    </Link>
      <p className="image-label">Biryani</p>
    </div>
    <div className="image-box">
      <img src="public/image/dho2.ico" className="image1" alt="Dhokla" />
      <p className="image-label">Dhosa</p>
    </div>
    <div className="image-box">
      <img src="public/image/dhok3.ico" className="image1" alt="Khaman" />
      <p className="image-label">Dhokla</p>
    </div>
    <div className="image-box">
      <img src="public/image/rolls1.ico" className="image1" alt="Rolls" />
      <p className="image-label">Rolls</p>
    </div>
    <div className="image-box">
      <img src="public/image/parat2.ico" className="image1" alt="Paratha" />
      <p className="image-label">Paratha</p>
    </div>
  </div>
</div>

</div>
<Footer/>
</>

 
  );
}
export default Home;