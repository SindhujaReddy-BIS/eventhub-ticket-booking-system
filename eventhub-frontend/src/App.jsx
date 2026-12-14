
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails.jsx';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import AdminBookings from './pages/AdminBookings';

function Home() {
    return (
        <div className="home-page">

            <nav className="navbar navbar-expand-lg bg-white px-4 py-3 shadow-sm">
                <div className="container">
                    <Link className="navbar-brand fw-bold fs-3" to="/">
                        Event<span style={{ color: '#16A085' }}>Hub.</span>
                    </Link>

                    <div className="ms-auto d-flex gap-2">
                        <Link to="/login" className="btn btn-outline-dark px-4">
                            Sign In
                        </Link>
                        <Link to="/register" className="btn btn-primary px-4">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="text-white py-5"
                     style={{ background: '#101D2B', minHeight: '470px' }}>
                <div className="container py-5">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <span className="badge rounded-pill mb-3 px-3 py-2"
                                  style={{ background: '#173E3A', color: '#62D6B8' }}>
                                YOUR EXPERIENCE STARTS HERE
                            </span>

                            <h1 className="display-3 fw-bold mb-4">
                                Find Your Next<br />
                                <span style={{ color: '#16A085' }}>
                                    Unforgettable
                                </span><br />
                                Experience.
                            </h1>

                            <p className="lead mb-4" style={{ color: '#C5D0D9' }}>
                                Discover exciting events, explore new experiences
                                and book your tickets effortlessly.
                            </p>

                            <Link to="/events" className="btn btn-primary btn-lg px-4 py-3">
                                Explore Events →
                            </Link>
                        </div>

                        <div className="col-lg-5 text-center mt-5 mt-lg-0">
                            <div className="p-5 rounded-4"
                                 style={{ background: '#1B3041' }}>
                                <div style={{ fontSize: '85px' }}>🎟️</div>
                                <h3 className="fw-bold mt-3">Make Memories</h3>
                                <p style={{ color: '#C5D0D9' }}>
                                    Great moments begin with great events.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container py-5">
                <div className="text-center mb-5">
                    <h2 className="fw-bold" style={{ color: '#101D2B' }}>
                        Explore Event Categories
                    </h2>
                    <p className="text-muted">
                        Find experiences that match your interests.
                    </p>
                </div>

                <div className="row g-4">
                    {[
                        { icon: '🎵', title: 'Music & Concerts', description: 'Enjoy live music and performances.' },
                        { icon: '💻', title: 'Technology', description: 'Explore tech events and conferences.' },
                        { icon: '🎭', title: 'Arts & Culture', description: 'Experience creativity and culture.' },
                        { icon: '⚽', title: 'Sports', description: 'Be part of exciting sporting events.' }
                    ].map((category) => (
                        <div className="col-md-6 col-lg-3" key={category.title}>
                            <div className="card h-100 p-4 text-center shadow-sm">
                                <div style={{ fontSize: '42px' }}>{category.icon}</div>
                                <h5 className="fw-bold mt-3">{category.title}</h5>
                                <p className="text-muted mb-0">{category.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="container pb-5">
                <div className="rounded-4 p-5 text-center text-white"
                     style={{ background: '#101D2B' }}>
                    <h2 className="fw-bold">Ready for your next experience?</h2>
                    <p className="mt-3" style={{ color: '#C5D0D9' }}>
                        Sign in to discover events and book your tickets.
                    </p>
                    <Link to="/login" className="btn btn-primary px-4 py-3 mt-2">
                        Get Started
                    </Link>
                </div>
            </section>

            <footer className="py-4 text-center text-white"
                    style={{ background: '#101D2B' }}>
                <h4 className="fw-bold">
                    Event<span style={{ color: '#16A085' }}>Hub.</span>
                </h4>
                <p style={{ color: '#C5D0D9' }}>Discover. Book. Experience.</p>
                <small style={{ color: '#91A0AD' }}>
                    © 2026 EventHub. All rights reserved.
                </small>
            </footer>

        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/events" element={<Events />} />
                <Route path="/events/:id" element={<EventDetails />} />
                <Route path="/my-bookings" element={<MyBookings />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/bookings" element={<AdminBookings />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
