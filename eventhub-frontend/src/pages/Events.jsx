
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = [
        'All',
        'Music',
        'Sports',
        'Entertainment',
        'Food',
        'Technology',
        'Education',
        'Business',
        'Lifestyle'
    ];

    const categoryStyles = {
        Music: { background: '#FCE7F3', color: '#BE185D', icon: '🎵' },
        Sports: { background: '#DBEAFE', color: '#1D4ED8', icon: '🏆' },
        Entertainment: { background: '#FEF3C7', color: '#B45309', icon: '🎭' },
        Food: { background: '#FFEDD5', color: '#C2410C', icon: '🍕' },
        Technology: { background: '#E0E7FF', color: '#3730A3', icon: '💻' },
        Education: { background: '#CCFBF1', color: '#0F766E', icon: '📚' },
        Business: { background: '#E2E8F0', color: '#334155', icon: '💼' },
        Lifestyle: { background: '#DCFCE7', color: '#15803D', icon: '🌿' }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await API.get('/events');
            setEvents(response.data);
        } catch (err) {
            setError('Unable to load events. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const filteredEvents = events.filter((event) => {
        const searchText = search.toLowerCase();

        const matchesSearch = (
            `${event.title || ''} ${event.location || ''} ${event.description || ''}`
        ).toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === 'All' ||
            (event.category || '').toLowerCase() ===
            selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="events-page">

            <style>{`
                .events-page {
                    background: #F4F7F8;
                    min-height: 100vh;
                    color: #202B36;
                }

                .events-navbar {
                    background: white;
                    border-bottom: 1px solid #E5E9ED;
                }

                .events-hero {
                    background: linear-gradient(120deg, #101D2B, #173E3A);
                    padding: 75px 0;
                }

                .events-search {
                    max-width: 650px;
                    border-radius: 12px;
                    padding: 15px 20px;
                    border: none;
                    box-shadow: 0 8px 25px rgba(0,0,0,0.12);
                }

                .category-btn {
                    border: 1px solid #DDE5E8;
                    background: white;
                    color: #101D2B;
                    border-radius: 30px;
                    padding: 10px 22px;
                    font-weight: 600;
                    transition: all 0.2s ease;
                }

                .category-btn:hover {
                    border-color: #16A085;
                    color: #117A65;
                    transform: translateY(-2px);
                }

                .category-btn.active {
                    background: #16A085;
                    color: white;
                    border-color: #16A085;
                }

                .event-card {
                    background: white;
                    border: 1px solid #E5E9ED;
                    border-radius: 18px;
                    overflow: hidden;
                    height: 100%;
                    transition: all 0.25s ease;
                }

                .event-card:hover {
                    transform: translateY(-7px);
                    box-shadow: 0 16px 35px rgba(16,29,43,0.12);
                }

                .event-card-header {
                    background: linear-gradient(135deg, #173E3A, #101D2B);
                    min-height: 150px;
                    padding: 25px;
                    color: white;
                }

                .event-card-body {
                    padding: 25px;
                }

                .event-title {
                    font-size: 21px;
                    font-weight: 750;
                    color: #101D2B;
                    min-height: 52px;
                }

                .event-description {
                    color: #718096;
                    line-height: 1.7;
                    min-height: 76px;
                }

                .event-price {
                    color: #16A085;
                    font-size: 23px;
                    font-weight: 800;
                }

                .event-details-btn {
                    background: #16A085;
                    border: 1px solid #16A085;
                    color: white;
                    border-radius: 9px;
                    padding: 11px;
                    font-weight: 650;
                    transition: 0.2s;
                }

                .event-details-btn:hover {
                    background: #117A65;
                    border-color: #117A65;
                    color: white;
                }

                .events-footer {
                    background: #101D2B;
                }

                @media (max-width: 576px) {
                    .events-hero {
                        padding: 50px 0;
                    }

                    .event-title {
                        font-size: 19px;
                    }
                }
            `}</style>

            {/* Navigation */}
            <nav className="navbar navbar-expand-lg events-navbar px-3 py-3">
                <div className="container">
                    <Link to="/" className="navbar-brand fw-bold fs-3">
                        Event<span style={{ color: '#16A085' }}>Hub.</span>
                    </Link>

                    <div className="ms-auto d-flex gap-3">
                        <Link to="/" className="text-dark fw-semibold">
                            Home
                        </Link>
                        <Link to="/login" className="text-dark fw-semibold">
                            Login
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="events-hero text-white">
                <div className="container">
                    <span className="badge rounded-pill px-3 py-2 mb-3"
                          style={{ background: '#16A085' }}>
                        DISCOVER • EXPERIENCE • ENJOY
                    </span>

                    <h1 className="display-4 fw-bold mb-3">
                        Discover Amazing Events
                    </h1>

                    <p style={{ color: '#D0D9DF', fontSize: '18px' }}>
                        Find exciting experiences, explore new interests,
                        and book your tickets with ease.
                    </p>

                    <div className="mt-4">
                        <input
                            type="text"
                            className="form-control form-control-lg events-search"
                            placeholder="🔍  Search events, locations or descriptions..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="container py-5">

                {/* Categories */}
                <div className="mb-5">
                    <h2 className="fw-bold">Explore Categories</h2>
                    <p className="text-muted">
                        Find events that match your interests.
                    </p>

                    <div className="d-flex flex-wrap gap-2 mt-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`category-btn ${
                                    selectedCategory === category ? 'active' : ''
                                }`}
                            >
                                {category === 'All' ? '✨ ' : ''}
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <hr className="mb-5" />

                {/* Event Heading */}
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                    <div>
                        <h2 className="fw-bold mb-1">Upcoming Events</h2>
                        <p className="text-muted mb-0">
                            Experiences worth remembering.
                        </p>
                    </div>

                    <span className="badge rounded-pill px-3 py-2"
                          style={{
                              background: '#DDF5EE',
                              color: '#117A65',
                              fontSize: '14px'
                          }}>
                        {filteredEvents.length} events found
                    </span>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-center py-5">
                        <div className="spinner-border"
                             style={{ color: '#16A085' }} />
                        <p className="mt-3 text-muted">
                            Loading amazing events...
                        </p>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                {/* Empty Results */}
                {!loading && !error && filteredEvents.length === 0 && (
                    <div className="text-center py-5 bg-white rounded-4">
                        <div style={{ fontSize: '55px' }}>🔍</div>
                        <h4 className="fw-bold mt-3">No events found</h4>
                        <p className="text-muted">
                            Try another search or choose a different category.
                        </p>

                        <button
                            className="btn btn-primary"
                            onClick={() => {
                                setSearch('');
                                setSelectedCategory('All');
                            }}
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

                {/* Event Cards */}
                {!loading && !error && (
                    <div className="row g-4">
                        {filteredEvents.map((event) => {
                            const category = event.category || 'Uncategorized';

                            const style = categoryStyles[category] || {
                                background: '#E2E8F0',
                                color: '#334155',
                                icon: '🎟️'
                            };

                            return (
                                <div className="col-md-6 col-lg-4" key={event.id}>
                                    <div className="event-card">

                                        <div className="event-card-header">
                                            <div style={{ fontSize: '48px' }}>
                                                {style.icon}
                                            </div>

                                            <small className="fw-semibold"
                                                   style={{ letterSpacing: '1.5px' }}>
                                                EVENT EXPERIENCE
                                            </small>
                                        </div>

                                        <div className="event-card-body">

                                            {/* Category Badge */}
                                            <span
                                                className="badge rounded-pill px-3 py-2 mb-3"
                                                style={{
                                                    background: style.background,
                                                    color: style.color,
                                                    fontSize: '12px'
                                                }}
                                            >
                                                {category}
                                            </span>

                                            <h4 className="event-title">
                                                {event.title}
                                            </h4>

                                            <p className="text-muted mb-3">
                                                📍 {event.location}
                                            </p>

                                            <p className="event-description">
                                                {event.description}
                                            </p>

                                            <hr />

                                            <div className="d-flex justify-content-between align-items-center mb-4">
                                                <div>
                                                    <small className="text-muted d-block">
                                                        Ticket Price
                                                    </small>
                                                    <span className="event-price">
                                                        ₹{event.ticketPrice}
                                                    </span>
                                                </div>

                                                <div className="text-end">
                                                    <small className="text-muted d-block">
                                                        Available Seats
                                                    </small>
                                                    <span className="fw-bold">
                                                        {event.availableSeats}
                                                    </span>
                                                </div>
                                            </div>

                                            <Link
                                                to={`/events/${event.id}`}
                                                className="btn event-details-btn w-100"
                                            >
                                                View Details →
                                            </Link>

                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="events-footer text-center text-white py-4">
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

export default Events;
