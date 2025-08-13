import React,{useState} from "react";
import { Link } from "react-router-dom";
import "./Checkout.css"
import Footer from "./Footer";
function Checkout(){
    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    alert(`Logging in with\nEmail: ${email}\nPassword: ${password}`);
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

      <div className="login-container">
         <form className="login-form" onSubmit={handleSubmit}>
    <img src="/image/logo10.png" alt="Logo" className="logo10" />

    <h2 className="login-title">Welcome Back!</h2>
    <p className="login-subtitle">Please login to your account</p>

    <label htmlFor="email" className="login-label">Email</label>
    <input
      type="email"
      id="email"
      className="login-input"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="you@example.com"
      required
    />

    <label htmlFor="password" className="login-label">Password</label>
    <input
      type="password"
      id="password"
      className="login-input"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="••••••••"
      required
    />

    <button type="submit" className="login-button">Login</button>

    <p className="login-footer-text">
      Don't have an account? <Link to="/signup" className="signup-link">Sign Up</Link>
    </p>
  </form>

      </div>
    <Footer/>
        </>
    )
}export default Checkout;