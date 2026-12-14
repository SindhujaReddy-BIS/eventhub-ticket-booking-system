
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import './Login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await API.post('/users/login', {
                email,
                password
            });

            localStorage.setItem('token', response.data.token);
            localStorage.setItem('userId', response.data.userId);
            localStorage.setItem('role', response.data.role);

            setMessage('Login successful! Welcome to EventHub.');
        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                'Login failed. Please check your credentials.'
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
                    Discover.<br />
                    Experience.<br />
                    Celebrate.
                </h1>

                <p>
                    Your next unforgettable experience starts here.
                    Discover exciting events and book your tickets
                    with just a few clicks.
                </p>

                <div className="login-feature">
                    <div><span>✓</span> Discover exciting events</div>
                    <div><span>✓</span> Easy and secure booking</div>
                    <div><span>✓</span> Manage all your tickets</div>
                </div>
            </div>

            <div className="login-right">
                <div className="login-card">

                    <h2>Welcome back!</h2>

                    <p className="login-subtitle">
                        Sign in to continue to EventHub.
                    </p>

                    <form onSubmit={handleLogin}>

                        <label>Email Address</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                    </form>

                    {message && (
                        <p className="login-message">{message}</p>
                    )}

                    <p className="text-center mt-4 mb-0">
                        Don't have an account?{' '}
                        <Link to="/register" style={{ color: '#16A085', fontWeight: 700 }}>
                            Create Account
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

export default Login;
