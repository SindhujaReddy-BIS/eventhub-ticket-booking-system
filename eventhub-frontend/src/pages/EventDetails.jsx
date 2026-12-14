
import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';

function EventDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState(null);
    const [tickets, setTickets] = useState(1);
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchEvent();
    }, [id]);

    const fetchEvent = async () => {
        try {
            const response = await API.get('/events');
            const selectedEvent = response.data.find(
                (item) => String(item.id) === id
            );

            setEvent(selectedEvent || null);
        } catch (error) {
            setMessage('Unable to load event details.');
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = async () => {
        const token = localStorage.getItem('token');

        if (!token) {
            navigate('/login');
            return;
        }

        setBooking(true);
        setMessage('');

        try {
            await API.post(
                `/bookings/book?eventId=${id}&numberOfTickets=${tickets}`
            );

            setMessage('Congratulations! Your tickets have been booked.');
            await fetchEvent();
        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                'Booking failed. Please try again.'
            );
        } finally {
            setBooking(false);
        }
    };

    if (loading) {
        return <div className="text-center mt-5">Loading event details...</div>;
    }

    if (!event) {
        return (
            <div className="container py-5 text-center">
                <h3>Event not found</h3>
                <Link to="/events" className="btn btn-primary mt-3">
                    Back to Events
                </Link>
            </div>
        );
    }

    const totalPrice = event.ticketPrice * tickets;

    return (
        <div style={{ background: '#F4F7F8', minHeight: '100vh' }}>

            <nav className="navbar bg-white px-4 py-3 shadow-sm">
                <div className="container">
                    <Link to="/" className="navbar-brand fw-bold fs-3">
                        Event<span style={{ color: '#16A085' }}>Hub.</span>
                    </Link>

                    <Link to="/events" className="btn btn-outline-dark">
                        ← Back to Events
                    </Link>
                </div>
            </nav>

            <section className="py-5" style={{ background: '#101D2B' }}>
                <div className="container text-white py-4">
                    <span style={{ color: '#16A085' }}>
                        EVENT DETAILS
                    </span>

                    <h1 className="display-4 fw-bold mt-3">
                        {event.title}
                    </h1>

                    <p className="lead mt-3" style={{ color: '#C5D0D9' }}>
                        📍 {event.location}
                    </p>
                </div>
            </section>

            <div className="container py-5">
                <div className="row g-4">

                    <div className="col-lg-7">
                        <div className="card shadow-sm p-4">
                            <h3 className="fw-bold mb-4">
                                About This Event
                            </h3>

                            <p className="text-muted">
                                {event.description}
                            </p>

                            <hr />

                            <h5 className="fw-bold">Event Date</h5>
                            <p className="text-muted">
                                {new Date(event.eventDate).toLocaleString()}
                            </p>

                            <h5 className="fw-bold">Location</h5>
                            <p className="text-muted">{event.location}</p>

                            <h5 className="fw-bold">Available Seats</h5>
                            <p className="text-muted">
                                {event.availableSeats}
                            </p>
                        </div>
                    </div>

                    <div className="col-lg-5">
                        <div className="card shadow-sm p-4">
                            <h3 className="fw-bold mb-4">
                                Book Your Tickets
                            </h3>

                            <p className="text-muted">Price per ticket</p>

                            <h2 className="fw-bold"
                                style={{ color: '#16A085' }}>
                                ₹{event.ticketPrice}
                            </h2>

                            <hr />

                            <label className="fw-bold mb-2">
                                Number of Tickets
                            </label>

                            <input
                                type="number"
                                className="form-control form-control-lg"
                                min="1"
                                max={Math.min(10, event.availableSeats)}
                                value={tickets}
                                onChange={(e) => {
                                    const value = Number(e.target.value);
                                    setTickets(
                                        Math.max(1, Math.min(10, event.availableSeats, value))
                                    );
                                }}
                                disabled={event.availableSeats < 1}
                            />

                            <div className="d-flex justify-content-between mt-4">
                                <span className="fw-bold">Total Amount</span>
                                <h4 className="fw-bold"
                                    style={{ color: '#16A085' }}>
                                    ₹{totalPrice}
                                </h4>
                            </div>

                            <button
                                className="btn btn-primary btn-lg w-100 mt-3"
                                onClick={handleBooking}
                                disabled={
                                    booking ||
                                    event.availableSeats < 1 ||
                                    tickets > event.availableSeats
                                }
                            >
                                {booking
                                    ? 'Booking...'
                                    : event.availableSeats < 1
                                        ? 'Sold Out'
                                        : 'Confirm Booking'}
                            </button>

                            {message && (
                                <div className="alert alert-info mt-3 mb-0">
                                    {message}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default EventDetails;
