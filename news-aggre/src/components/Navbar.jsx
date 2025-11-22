import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ savedCount }) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [isSignup, setIsSignup] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setIsLoggedIn(true);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      alert("Please fill in all fields.");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));
    alert("Account created successfully!");
    setIsLoggedIn(true);
    setShowModal(false);
    navigate("/");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (
      storedUser &&
      storedUser.email === formData.email &&
      storedUser.password === formData.password
    ) {
      alert("Login successful!");
      setIsLoggedIn(true);
      setShowModal(false);
      navigate("/");
    } else {
      alert("Invalid email or password.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo" onClick={() => navigate("/")}>
          NewsAggregator
        </div>

        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/saved">Saved ({savedCount})</Link>

          {!isLoggedIn ? (
            <button className="nav-btn" onClick={() => setShowModal(true)}>
              Sign In
            </button>
          ) : (
            <button className="nav-btn" onClick={handleLogout}>
              Sign Out
            </button>
          )}
        </div>
      </nav>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{isSignup ? "Sign Up" : "Login"}</h2>
            <form onSubmit={isSignup ? handleSignup : handleLogin}>
              {isSignup && (
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              )}
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />

              <button type="submit" className="submit-btn">
                {isSignup ? "Sign Up" : "Login"}
              </button>
            </form>

            <p className="switch-text">
              {isSignup ? (
                <>
                  Already have an account?{" "}
                  <span onClick={() => setIsSignup(false)}>Login</span>
                </>
              ) : (
                <>
                  Don't have an account?{" "}
                  <span onClick={() => setIsSignup(true)}>Sign Up</span>
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
