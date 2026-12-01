import React, { useState } from "react";
import "./Login.css";
import { useNavigate, Link } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaStethoscope,
  FaBed,
  FaUserNurse,
  FaFlask,
  FaPills,
  FaBell,
} from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const QUICK_LOGINS = [
  { label: "Doctor", icon: <FaStethoscope />, email: "doctor@gmail.com" },
  { label: "Patient", icon: <FaBed />, email: "patient@gmail.com" },
  { label: "Nurse", icon: <FaUserNurse />, email: "nurse@gmail.com" },
  { label: "Lab", icon: <FaFlask />, email: "lab@gmail.com" },
  { label: "Pharmacy", icon: <FaPills />, email: "pharmacy@gmail.com" },
  { label: "Reception", icon: <FaBell />, email: "reception@gmail.com" },
];

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${BASE_URL}/api/auth/login`, {
        email,
        password,
      });

      const { token, user, staff } = response.data;

      localStorage.setItem("jwt", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("staff", JSON.stringify(staff));

      toast.success("Login Successful");

      if (user.role === "ADMIN") navigate("/admin-dashboard");
      else if (user.designation === "Receptionist")
        navigate("/receptionist-dashboard");
      else if (user.role === "DOCTOR") navigate("/doctor-dashboard");
      else if (
        user.designation === "Metron" ||
        user.designation === "O.T. Attendant"
      )
        navigate("/nurse-dashboard");
      else if (user.designation === "Pathologist")
        navigate("/lab-dashboard");
      else if (user.role === "PATIENT") navigate("/patient-dashboard");
      else if (user.designation === "Pharmacists")
        navigate("/inventoryManager-dashboard");
      else if (user.designation === "Sonography Assist")
        navigate("/sonography-dashboard");
      else if (user.designation === "Radiology")
        navigate("/radiology-dashboard");
      else {
        toast.error("Unknown Role");
      }
    } catch (err) {
      console.log(err);
      toast.error(
        err.response?.data?.message || "Invalid Email or Password"
      );
    }
  };

  const handleDesignationClick = (label) => {
    const selected = QUICK_LOGINS.find((item) => item.label === label);
    if (!selected) return;
    setEmail(selected.email);
    setPassword("123456");
  };

  return (
    <div className="login-page">
      <ToastContainer />

      {/* Left: Hero */ }
      <section className="hero">
        <h1>Care That Feels Like Family</h1>
        <p>
          Compassionate care, trusted expertise, and a healing environment for
          you and your loved ones — every step of the way.
        </p>
      </section>

      {/* Right: Login */ }
      <section className="login-side">
        <div className="login-card">
          <div className="brand">
            <svg className="brand-logo" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="30" fill="#14908e" />
              <path
                d="M32 50 C18 42 16 28 32 16 C48 28 46 42 32 50Z"
                fill="#ffffff"
              />
              <path
                d="M32 50 V28"
                stroke="#14908e"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <div className="brand-name">
              <strong>CareCure</strong>
              <span>Hospital</span>
            </div>
          </div>

          <h2>Welcome Back</h2>
          <p className="subtitle">
            Sign in to continue to your CareCure account
          </p>

          <form onSubmit={ handleSubmit }>
            <label className="field-label" htmlFor="login-email">
              Email
            </label>
            <div className="field">
              <FaEnvelope className="field-icon" />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={ email }
                onChange={ (e) => setEmail(e.target.value) }
                required
              />
            </div>

            <label className="field-label" htmlFor="login-password">
              Password
            </label>
            <div className="field">
              <FaLock className="field-icon" />
              <input
                id="login-password"
                type={ showPassword ? "text" : "password" }
                placeholder="Enter your password"
                value={ password }
                onChange={ (e) => setPassword(e.target.value) }
                required
              />
              <button
                type="button"
                className="field-toggle"
                onClick={ () => setShowPassword((prev) => !prev) }
                aria-label={ showPassword ? "Hide password" : "Show password" }
              >
                { showPassword ? <FaEyeSlash /> : <FaEye /> }
              </button>
            </div>

            <div className="options">
              <label className="remember">
                <input
                  type="checkbox"
                  checked={ rememberMe }
                  onChange={ (e) => setRememberMe(e.target.checked) }
                />
                <span>Remember me</span>
              </label>

              <Link to="/forgot-password" className="forgot-link">
                Forgot Password?
              </Link>
            </div>

            <button className="login-btn" type="submit">
              Login
            </button>
          </form>

          <div className="divider">
            <span>Or continue as</span>
          </div>

          <div className="designation-grid">
            { QUICK_LOGINS.map((item) => (
              <button
                key={ item.label }
                type="button"
                className="designation-card"
                onClick={ () => handleDesignationClick(item.label) }
              >
                <span className="d-icon">{ item.icon }</span>
                <span>{ item.label }</span>
              </button>
            )) }
          </div>

          <p className="register-text">Don't have an account?</p>
          <Link to="/patient-register" className="register-link">
            Register Patient
          </Link>
        </div>

        <div className="footer-links">
          Terms • Privacy • © { new Date().getFullYear() } CareCure Hospital
        </div>
      </section>
    </div>
  );
};

export default Login;