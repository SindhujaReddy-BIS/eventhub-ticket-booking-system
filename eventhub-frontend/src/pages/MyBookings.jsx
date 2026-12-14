
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function MyBookings() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [cancellingId, setCancellingId] = useState(null);

    useEffect(() => {
        if (!localStorage.getItem('token')) {
            navigate('/login');
            return;
        }

        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await API.get('/bookings/my');
            setBookings(response.data);
        } catch (error) {
            setMessage('Unable to load your bookings.');
        } finally {
            setLoading(false);
        }
    };

    const cancelBooking = async (bookingId) => {
        const confirmed = window.confirm(
            'Are you sure you want to cancel this booking?'
        );

        if (!confirmed) return;

        setCancellingId(bookingId);
        setMessage('');

        try {
            await API.put(`/bookings/cancel/${bookingId}`);

            setMessage('Booking cancelled successfully!');
            await fetchBookings();
        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                'Unable to cancel booking.'
            );
        } finally {
            setCancellingId(null);
        }
    };

    const confirmedBookings = bookings.filter(
        booking => booking.status !== 'CANCELLED'
    ).length;

    const cancelledBookings = bookings.filter(
        booking => booking.status === 'CANCELLED'
    ).length;

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('role');
        navigate('/login');
    };

    return (
        <div className="my-bookings-page">

            <style>{`
                .my-bookings-page {
                    min-height: 100vh;
                    background: #F4F7F8;
                    color: #202B36;
                }

                .booking-navbar {
                    background: #FFFFFF;
                    border-bottom: 1px solid #E5E9ED;
                }

                .booking-hero {
                    background: linear-gradient(120deg, #101D2B, #173E3A);
                    padding: 65px 0;
                }

                .booking-stat {
                    background: #FFFFFF;
                    border: 1px solid #E5E9ED;
                    border-radius: 15px;
                    padding: 24px;
                    height: 100%;
                    transition: 0.2s;
                }

                .booking-stat:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 10px 25px rgba(16,29,43,0.08);
                }

                .booking-card {
                    background: #FFFFFF;
                    border: 1px solid #E5E9ED;
                    border-radius: 17px;
                    padding: 25px;
                    height: 100%;
                    transition: 0.25s;
                }

                .booking-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 12px 30px rgba(16,29,43,0.09);
                }

                .booking-event-icon {
                    width: 55px;
                    height: 55px;
                    background: #E1F5EF;
                    border-radius: 13px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 27px;
                    flex-shrink: 0;
                }

                .booking-price {
                    color: #16A085;
                    font-size: 24px;
                    font-weight: 800;
                }

                .booking-cancel {
                    border-radius: 9px;
                    padding: 10px 18px;
                    font-weight: 600;
                }

                .booking-explore {
                    background: #16A085;
                    color: white;
                    border: 1px solid #16A085;
                    border-radius: 9px;
                    padding: 11px 22px;
                    font-weight: 600;
                }

                .booking-explore:hover {
                    background: #117A65;
                    color: white;
                }

                .booking-footer {
                    background: #101D2B;
                }
            `}</style>

            {/* Navigation */}
            <nav className="navbar booking-navbar px-3 py-3">
                <div className="container">

                    <Link to="/" className="navbar-brand fw-bold fs-3">
                        Event<span style={{ color: '#16A085' }}>Hub.</span>
                    </Link>

                    <div className="d-flex gap-2 flex-wrap">
                        <Link to="/events"
                              className="btn btn-outline-dark">
                            Explore Events
                        </Link>

                        <button
                            className="btn btn-outline-danger"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </div>

                </div>
            </nav>

            {/* Hero */}
            <section className="booking-hero text-white">
                <div className="container">

                    <span className="badge rounded-pill px-3 py-2 mb-3"
                          style={{ background: '#16A085' }}>
                        YOUR EVENT HUB
                    </span>

                    <h1 className="display-5 fw-bold">
                        My Bookings
                    </h1>

                    <p style={{ color: '#C5D0D9', fontSize: '17px' }}>
                        All your event experiences, together in one place.
                    </p>

                </div>
            </section>

            <section className="container py-5">

                {/* Messages */}
                {message && (
                    <div className="alert alert-info">
                        {message}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border"
                             style={{ color: '#16A085' }} />
                        <p className="mt-3">
                            Loading your bookings...
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Statistics */}
                        <div className="row g-4 mb-5">

                            <div className="col-md-4">
                                <div className="booking-stat">
                                    <div className="text-muted mb-2">
                                        Total Bookings
                                    </div>
                                    <h2 className="fw-bold mb-0">
                                        {bookings.length}
                                    </h2>
                                    <small className="text-muted">
                                        All booking records
                                    </small>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="booking-stat">
                                    <div className="text-muted mb-2">
                                        Confirmed Bookings
                                    </div>
                                    <h2 className="fw-bold mb-0"
                                        style={{ color: '#16A085' }}>
                                        {confirmedBookings}
                                    </h2>
                                    <small className="text-muted">
                                        Active reservations
                                    </small>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="booking-stat">
                                    <div className="text-muted mb-2">
                                        Cancelled Bookings
                                    </div>
                                    <h2 className="fw-bold mb-0"
                                        style={{ color: '#DC3545' }}>
                                        {cancelledBookings}
                                    </h2>
                                    <small className="text-muted">
                                        Cancelled reservations
                                    </small>
                                </div>
                            </div>

                        </div>

                        {/* Booking Heading */}
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h2 className="fw-bold mb-1">
                                    Booking History
                                </h2>
                                <p className="text-muted mb-0">
                                    Manage your reservations.
                                </p>
                            </div>
                        </div>

                        {/* Empty State */}
                        {bookings.length === 0 ? (
                            <div className="booking-card text-center py-5">
                                <div style={{ fontSize: '55px' }}>
                                    🎟️
                                </div>

                                <h3 className="fw-bold mt-3">
                                    No bookings yet
                                </h3>

                                <p className="text-muted">
                                    Your next unforgettable experience
                                    is waiting for you!
                                </p>

                                <Link to="/events"
                                      className="btn booking-explore mt-3">
                                    Explore Events →
                                </Link>
                            </div>
                        ) : (

                            /* Booking Cards */
                            <div className="row g-4">

                                {bookings.map((booking) => {

                                    const isCancelled =
                                        booking.status === 'CANCELLED';

                                    return (
                                        <div
                                            className="col-lg-6"
                                            key={booking.id}
                                        >

                                            <div className="booking-card">

                                                {/* Event Header */}
                                                <div className="d-flex justify-content-between align-items-start gap-2">

                                                    <div className="d-flex gap-3">

                                                        <div className="booking-event-icon">
                                                            🎟️
                                                        </div>

                                                        <div>
                                                            <h4 className="fw-bold mb-1">
                                                                {booking.event?.title || 'Event'}
                                                            </h4>

                                                            <small className="text-muted">
                                                                Booking ID: #{booking.id}
                                                            </small>
                                                        </div>

                                                    </div>

                                                    <span
                                                        className={`badge rounded-pill px-3 py-2 ${
                                                            isCancelled
                                                                ? 'bg-danger'
                                                                : 'bg-success'
                                                        }`}
                                                    >
                                                        {booking.status || 'CONFIRMED'}
                                                    </span>

                                                </div>

                                                <hr />

                                                {/* Event Details */}
                                                <div className="mb-3">
                                                    <p className="text-muted mb-2">
                                                        📍 {booking.event?.location || 'Location unavailable'}
                                                    </p>

                                                    <p className="text-muted mb-2">
                                                        📅 Event Date:{' '}
                                                        {booking.event?.eventDate
                                                            ? new Date(booking.event.eventDate).toLocaleString()
                                                            : 'N/A'}
                                                    </p>

                                                    <p className="text-muted mb-0">
                                                        🕒 Booked On:{' '}
                                                        {booking.bookingDate
                                                            ? new Date(booking.bookingDate).toLocaleString()
                                                            : 'N/A'}
                                                    </p>
                                                </div>

                                                <hr />

                                                {/* Payment Details */}
                                                <div className="row align-items-center">

                                                    <div className="col-6">
                                                        <small className="text-muted d-block">
                                                            Tickets
                                                        </small>

                                                        <h5 className="fw-bold mb-0">
                                                            {booking.numberOfTickets}
                                                        </h5>
                                                    </div>

                                                    <div className="col-6 text-end">
                                                        <small className="text-muted d-block">
                                                            Total Amount
                                                        </small>

                                                        <div className="booking-price">
                                                            ₹{booking.totalPrice}
                                                        </div>
                                                    </div>

                                                </div>

                                                {/* Cancellation */}
                                                {!isCancelled && (
                                                    <button
                                                        className="btn btn-outline-danger booking-cancel w-100 mt-4"
                                                        disabled={cancellingId === booking.id}
                                                        onClick={() => cancelBooking(booking.id)}
                                                    >
                                                        {cancellingId === booking.id
                                                            ? 'Cancelling...'
                                                            : 'Cancel Booking'}
                                                    </button>
                                                )}

                                                {isCancelled && (
                                                    <div className="text-center mt-4 p-2 rounded"
                                                         style={{
                                                             background: '#FFF1F2',
                                                             color: '#BE123C'
                                                         }}>
                                                        This booking has been cancelled.
                                                    </div>
                                                )}

                                            </div>

                                        </div>
                                    );
                                })}

                            </div>
                        )}

                    </>
                )}

            </section>

            {/* Footer */}
            <footer className="booking-footer text-center text-white py-4">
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

export default MyBookings;
