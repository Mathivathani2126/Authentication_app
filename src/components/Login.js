import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api.js"; // adjust path to your api file

export default function LoginForm() {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [data, setData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data: res } = await API.post('api/auth', data);
      localStorage.setItem('token', res.token);
      navigate('/');
    } catch (err) {
      const msg = err?.response?.data || err?.response?.message || "Login failed";
      setError(typeof msg === "string" ? msg : "Login failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <h3 className="mb-4 text-center text-success fw-bold">Login</h3>
              {error && <div className="alert alert-danger">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-success btn-lg">
                    Login
                  </button>
                </div>
              </form>
              <div className="text-center mt-4">
                <span>Don’t have an account?</span>
                <Link to="/signup" className="text-primary fw-bold">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
