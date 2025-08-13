import React, { useState } from "react";
import './Signup.css';
import { Link } from "react-router-dom";

function Signup() {
   const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false); // ✅ Success state

  const handleSignup = (e) => {
    e.preventDefault();

    // You could also add API call here to actually register the user
    console.log('User registered:', { name, email, password, phone, address });

    // ✅ Set success state
    setSignupSuccess(true);

    // Optionally reset the form
    setName('');
    setEmail('');
    setPassword('');
    setPhone('');
    setAddress('');
  };

  

  return (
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
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSignup}>
        <img src="/image/logo10.png" alt="Logo" className="logo10" />
        <h2 className="signup-title">Create Account</h2>
        <p className="signup-subtitle">Join us for fast food delivery!</p>

        <label className="signup-label">Full Name</label>
        <input
          type="text"
          className="signup-input"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label className="signup-label">Email</label>
        <input
          type="email"
          className="signup-input"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="signup-label">Password</label>
        <input
          type="password"
          className="signup-input"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label className="signup-label">Phone Number</label>
        <input
          type="tel"
          className="signup-input"
          placeholder="+1 234 567 890"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label className="signup-label">Delivery Address</label>
        <input
          type="text"
          className="signup-input"
          placeholder="123 Street Name, City"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <button type="submit" className="signup-button">Sign Up</button>

        {signupSuccess && (
          <p className="success-message">✅ Account created successfully!</p>
        )}

        <p className="signup-footer-text">
          Already have an account?{' '}
          <Link to="/checkout" className="login-link">Login</Link>
        </p>
      </form>
    </div>
  
      
      
    </>
  );
}

export default Signup;
