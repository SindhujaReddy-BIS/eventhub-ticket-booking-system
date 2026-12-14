
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function AdminDashboard() {
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [submitting, setSubmitting] = useState(false);

    const categories = [
        'Music',
        'Sports',
        'Entertainment',
        'Food',
        'Technology',
        'Education',
        'Business',
        'Lifestyle'
    ];

    const initialFormData = {
        title: '',
        description: '',
        category: '',
        location: '',
        eventDate: '',
        ticketPrice: '',
        totalSeats: ''
    };

    const [formData, setFormData] = useState(initialFormData);

    useEffect(() => {
        if (localStorage.getItem('role') !== 'ADMIN') {
            navigate('/login');
            return;
        }

        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await API.get('/events');
            setEvents(response.data);
        } catch (error) {
            setMessage('Unable to load events.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        setMessage('');
        setSubmitting(true);

        try {
            await API.post('/events', {
                ...formData,
                ticketPrice: Number(formData.ticketPrice),
                totalSeats: Number(formData.totalSeats)
            });

            setMessage('Event created successfully!');
            setFormData(initialFormData);
            await fetchEvents();
        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                'Unable to create event.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteEvent = async (id) => {
        if (!window.confirm('Are you sure you want to delete this event?')) {
            return;
        }

        try {
            await API.delete(`/events/${id}`);
            setMessage('Event deleted successfully!');
            await fetchEvents();
        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                'Unable to delete event.'
            );
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('role');
        navigate('/login');
    };

    const totalSeats = events.reduce(
        (sum, event) => sum + Number(event.totalSeats || 0), 0
    );

    const availableSeats = events.reduce(
        (sum, event) => sum + Number(event.availableSeats || 0), 0
    );

    const bookedSeats = totalSeats - availableSeats;

    const filteredEvents = events.filter((event) => {
        const matchesSearch =
            `${event.title || ''} ${event.location || ''}`
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === 'All' ||
            (event.category || '').toLowerCase() ===
            selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    const inputStyle = {
        borderRadius: '9px',
        padding: '12px',
        border: '1px solid #DDE5E8'
    };

    return (
        <div className="admin-page">

            <style>{`
                .admin-page {
                    background: #F4F7F8;
                    min-height: 100vh;
                    color: #202B36;
                }

                .admin-navbar {
                    background: white;
                    border-bottom: 1px solid #E5E9ED;
                }

                .admin-hero {
                    background: linear-gradient(120deg, #101D2B, #173E3A);
                    padding: 65px 0;
                }

                .admin-stat {
                    background: white;
                    border: 1px solid #E5E9ED;
                    border-radius: 16px;
                    padding: 25px;
                    height: 100%;
                    transition: 0.2s;
                }

                .admin-stat:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 25px rgba(16,29,43,0.08);
                }

                .admin-panel {
                    background: white;
                    border: 1px solid #E5E9ED;
                    border-radius: 16px;
                    padding: 30px;
                }

                .admin-section-title {
                    font-weight: 750;
                    color: #101D2B;
                }

                .admin-submit {
                    background: #16A085;
                    border: 1px solid #16A085;
                    color: white;
                    padding: 12px 25px;
                    border-radius: 9px;
                    font-weight: 650;
                }

                .admin-submit:hover {
                    background: #117A65;
                    color: white;
                }

                .admin-table th {
                    background: #F4F7F8;
                    color: #536273;
                    font-size: 13px;
                    white-space: nowrap;
                    padding: 15px;
                }

                .admin-table td {
                    padding: 16px 15px;
                    vertical-align: middle;
                }

                .admin-table tbody tr:hover {
                    background: #F8FBFA;
                }

                .admin-filter {
                    border-radius: 9px;
                    padding: 11px;
                    border: 1px solid #DDE5E8;
                }

                @media(max-width: 576px) {
                    .admin-panel {
                        padding: 18px;
                    }

                    .admin-hero {
                        padding: 45px 0;
                    }
                }
            `}</style>

            {/* Navigation */}
            <nav className="navbar admin-navbar px-3 py-3">
                <div className="container">

                    <Link to="/" className="navbar-brand fw-bold fs-3">
                        Event<span style={{ color: '#16A085' }}>Hub.</span>
                    </Link>

                    <div className="d-flex gap-2 flex-wrap">
                        <Link
                            to="/admin/bookings"
                            className="btn text-white"
                            style={{ background: '#16A085' }}
                        >
                            📋 Manage Bookings
                        </Link>

                        <Link to="/events" className="btn btn-outline-dark">
                            View Website
                        </Link>

                        <button
                            className="btn btn-outline-danger"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>

                </div>
            </nav>

            {/* Header */}
            <section className="admin-hero text-white">
                <div className="container">

                    <p className="fw-semibold mb-2"
                       style={{ color: '#16A085', letterSpacing: '2px' }}>
                        ADMINISTRATION
                    </p>

                    <h1 className="display-5 fw-bold">
                        Admin Dashboard
                    </h1>

                    <p style={{ color: '#C5D0D9', fontSize: '17px' }}>
                        Manage your events, categories and ticket availability.
                    </p>

                </div>
            </section>

            <main className="container py-5">

                {message && (
                    <div className="alert alert-info alert-dismissible">
                        {message}
                        <button
                            type="button"
                            className="btn-close"
                            onClick={() => setMessage('')}
                        />
                    </div>
                )}

                {/* Statistics */}
                <div className="row g-4 mb-5">

                    <div className="col-md-4">
                        <div className="admin-stat">
                            <div className="d-flex justify-content-between">
                                <span className="text-muted">
                                    Total Events
                                </span>
                                <span style={{ fontSize: '25px' }}>🎟️</span>
                            </div>
                            <h2 className="fw-bold mt-3">
                                {events.length}
                            </h2>
                            <small className="text-muted">
                                Events on platform
                            </small>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="admin-stat">
                            <div className="d-flex justify-content-between">
                                <span className="text-muted">
                                    Total Seats
                                </span>
                                <span style={{ fontSize: '25px' }}>💺</span>
                            </div>
                            <h2 className="fw-bold mt-3">
                                {totalSeats}
                            </h2>
                            <small className="text-muted">
                                Total event capacity
                            </small>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="admin-stat">
                            <div className="d-flex justify-content-between">
                                <span className="text-muted">
                                    Booked Seats
                                </span>
                                <span style={{ fontSize: '25px' }}>📊</span>
                            </div>
                            <h2 className="fw-bold mt-3"
                                style={{ color: '#16A085' }}>
                                {bookedSeats}
                            </h2>
                            <small className="text-muted">
                                Seats currently booked
                            </small>
                        </div>
                    </div>

                </div>

                {/* Create Event */}
                <div className="admin-panel mb-5">

                    <div className="mb-4">
                        <h3 className="admin-section-title">
                            Create New Event
                        </h3>
                        <p className="text-muted">
                            Add a new experience to EventHub.
                        </p>
                    </div>

                    <form onSubmit={handleCreateEvent}>
                        <div className="row g-4">

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Event Title
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    style={inputStyle}
                                    name="title"
                                    placeholder="Enter event title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Event Category
                                </label>
                                <select
                                    className="form-select"
                                    style={inputStyle}
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Select category
                                    </option>

                                    {categories.map(category => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    style={inputStyle}
                                    name="location"
                                    placeholder="Enter event location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Event Date
                                </label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    style={inputStyle}
                                    name="eventDate"
                                    value={formData.eventDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-12">
                                <label className="form-label fw-semibold">
                                    Event Description
                                </label>
                                <textarea
                                    className="form-control"
                                    style={inputStyle}
                                    name="description"
                                    rows="4"
                                    placeholder="Describe your event..."
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Ticket Price (₹)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    className="form-control"
                                    style={inputStyle}
                                    name="ticketPrice"
                                    placeholder="Enter ticket price"
                                    value={formData.ticketPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label fw-semibold">
                                    Total Seats
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    className="form-control"
                                    style={inputStyle}
                                    name="totalSeats"
                                    placeholder="Enter total seats"
                                    value={formData.totalSeats}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-12">
                                <button
                                    type="submit"
                                    className="btn admin-submit"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? 'Creating Event...'
                                        : '+ Create Event'}
                                </button>
                            </div>

                        </div>
                    </form>
                </div>

                {/* Manage Events */}
                <div className="admin-panel">

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                        <div>
                            <h3 className="admin-section-title mb-1">
                                Manage Events
                            </h3>
                            <p className="text-muted mb-0">
                                View, search and manage your events.
                            </p>
                        </div>

                        <span className="badge rounded-pill px-3 py-2"
                              style={{
                                  background: '#E1F5EF',
                                  color: '#117A65'
                              }}>
                            {filteredEvents.length} Events
                        </span>
                    </div>

                    {/* Search and Filter */}
                    <div className="row g-3 mb-4">

                        <div className="col-md-7">
                            <input
                                type="text"
                                className="form-control admin-filter"
                                placeholder="Search event or location..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="col-md-5">
                            <select
                                className="form-select admin-filter"
                                value={selectedCategory}
                                onChange={e => setSelectedCategory(e.target.value)}
                            >
                                <option value="All">All Categories</option>
                                {categories.map(category => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border"
                                 style={{ color: '#16A085' }} />
                            <p className="mt-3">Loading events...</p>
                        </div>
                    ) : filteredEvents.length === 0 ? (
                        <div className="text-center py-5">
                            <h5>No events found</h5>
                            <p className="text-muted">
                                Try changing your search or category.
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table admin-table align-middle">

                                <thead>
                                <tr>
                                    <th>Event</th>
                                    <th>Category</th>
                                    <th>Location</th>
                                    <th>Price</th>
                                    <th>Seats</th>
                                    <th>Action</th>
                                </tr>
                                </thead>

                                <tbody>
                                {filteredEvents.map(event => (
                                    <tr key={event.id}>

                                        <td>
                                            <div className="fw-bold">
                                                {event.title}
                                            </div>
                                            <small className="text-muted">
                                                ID: #{event.id}
                                            </small>
                                        </td>

                                        <td>
                                                <span
                                                    className="badge rounded-pill px-3 py-2"
                                                    style={{
                                                        background: '#E1F5EF',
                                                        color: '#117A65'
                                                    }}
                                                >
                                                    {event.category || 'Uncategorized'}
                                                </span>
                                        </td>

                                        <td>{event.location}</td>

                                        <td className="fw-semibold">
                                            ₹{event.ticketPrice}
                                        </td>

                                        <td>
                                                <span className="fw-semibold">
                                                    {event.availableSeats}
                                                </span>
                                            <small className="text-muted">
                                                {' '}/ {event.totalSeats}
                                            </small>
                                        </td>

                                        <td>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDeleteEvent(event.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>
                                ))}
                                </tbody>

                            </table>
                        </div>
                    )}

                </div>

            </main>

            {/* Footer */}
            <footer className="text-center text-white py-4"
                    style={{ background: '#101D2B' }}>
                <h5 className="fw-bold">
                    Event<span style={{ color: '#16A085' }}>Hub.</span>
                </h5>
                <p style={{ color: '#C5D0D9' }}>
                    Discover experiences. Create memories.
                </p>
                <small style={{ color: '#9AAAB7' }}>
                    © 2026 EventHub. All rights reserved.
                </small>
            </footer>

        </div>
    );
}

export default AdminDashboard;
