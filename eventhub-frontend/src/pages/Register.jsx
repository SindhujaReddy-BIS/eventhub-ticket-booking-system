
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import './Login.css';

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            await API.post('/users/register', formData);

            setMessage('Account created successfully! Redirecting to login...');

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-left">
                <div className="login-brand">
                    Event<span>Hub.</span>
                </div>

                <h1>
                    Join Us.<br />
                    Discover More.<br />
                    Make Memories.
                </h1>

                <p>
                    Create your EventHub account and explore exciting
                    events, book tickets and enjoy unforgettable experiences.
                </p>

                <div className="login-feature">
                    <div><span>✓</span> Create your free account</div>
                    <div><span>✓</span> Discover amazing events</div>
                    <div><span>✓</span> Book tickets easily</div>
                </div>
            </div>

            <div className="login-right">
                <div className="login-card">

                    <h2>Create Account</h2>

                    <p className="login-subtitle">
                        Sign up to get started with EventHub.
                    </p>

                    <form onSubmit={handleRegister}>

                        <label>First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            className="form-control"
                            placeholder="Enter first name"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                        />

                        <label>Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            className="form-control"
                            placeholder="Enter last name"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                        />

                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Create password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength="8"
                            required
                        />

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                    </form>

                    {message && (
                        <p className="login-message">{message}</p>
                    )}

                    <p className="text-center mt-4 mb-0">
                        Already have an account?{' '}
                        <Link to="/login"
                              style={{ color: '#16A085', fontWeight: 700 }}>
                            Sign In
                        </Link>
                    </p>

                    <div className="text-center mt-4">
                        <Link to="/" style={{ color: '#718096' }}>
                            ← Back to Home
                        </Link>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Register;
