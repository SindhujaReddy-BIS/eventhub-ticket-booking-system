
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function AdminBookings() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('ALL');
    const [cancellingId, setCancellingId] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');

        if (!token || role !== 'ADMIN') {
            navigate('/login');
            return;
        }

        fetchBookings();
    }, [navigate]);

    // Fetch all customer bookings
    const fetchBookings = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/bookings/all');
            setBookings(response.data);
        } catch (err) {
            console.error('Error fetching bookings:', err);

            setError(
                err.response?.data?.message ||
                err.response?.data ||
                'Unable to load bookings. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    // Admin cancellation
    const handleCancelBooking = async (bookingId) => {
        const confirmCancel = window.confirm(
            `Are you sure you want to cancel booking #${bookingId}?`
        );

        if (!confirmCancel) return;

        try {
            setCancellingId(bookingId);

            await API.put(`/bookings/admin/cancel/${bookingId}`);

            alert('Booking cancelled successfully! Seats have been restored.');

            await fetchBookings();
        } catch (err) {
            console.error('Error cancelling booking:', err);

            const errorMessage =
                err.response?.data?.message ||
                err.response?.data ||
                'Unable to cancel booking. Please try again.';

            alert(errorMessage);
        } finally {
            setCancellingId(null);
        }
    };

    // Search and status filtering
    const filteredBookings = useMemo(() => {
        return bookings.filter((booking) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                (booking.customerName || '').toLowerCase().includes(searchText) ||
                (booking.customerEmail || '').toLowerCase().includes(searchText) ||
                (booking.eventTitle || '').toLowerCase().includes(searchText);

            const matchesStatus =
                selectedStatus === 'ALL' ||
                booking.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });
    }, [bookings, search, selectedStatus]);

    // Statistics
    const totalRevenue = bookings
        .filter((booking) => booking.status === 'CONFIRMED')
        .reduce(
            (total, booking) =>
                total + Number(booking.totalAmount || 0),
            0
        );

    const confirmedBookings = bookings.filter(
        (booking) => booking.status === 'CONFIRMED'
    ).length;

    const cancelledBookings = bookings.filter(
        (booking) => booking.status === 'CANCELLED'
    ).length;

    // Date formatting
    const formatDate = (date) => {
        if (!date) return 'N/A';

        return new Date(date).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });
    };

    // Currency formatting
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2
        }).format(amount || 0);
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('role');

        navigate('/login');
    };

    return (
        <div style={{ background: '#F4F7F8', minHeight: '100vh' }}>

            {/* Navbar */}
            <nav
                className="navbar navbar-expand-lg px-4 py-3 shadow-sm"
                style={{ background: '#101D2B' }}
            >
                <div className="container-fluid">

                    <Link
                        to="/admin"
                        className="navbar-brand fw-bold fs-3 text-white"
                    >
                        Event<span style={{ color: '#16A085' }}>Hub.</span>
                    </Link>

                    <div className="d-flex gap-2 flex-wrap">

                        <Link
                            to="/admin"
                            className="btn btn-outline-light"
                        >
                            Dashboard
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="btn text-white"
                            style={{ background: '#16A085' }}
                        >
                            Logout
                        </button>

                    </div>
                </div>
            </nav>

            <div className="container-fluid px-4 py-5">

                {/* Heading */}
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                    <div>
                        <h2
                            className="fw-bold"
                            style={{ color: '#101D2B' }}
                        >
                            Booking Management
                        </h2>

                        <p className="text-muted mb-0">
                            Monitor and manage all customer bookings.
                        </p>
                    </div>

                    <button
                        onClick={fetchBookings}
                        className="btn px-4 text-white"
                        style={{ background: '#16A085' }}
                        disabled={loading}
                    >
                        ↻ Refresh Bookings
                    </button>

                </div>

                {/* Statistics */}
                <div className="row g-4 mb-4">

                    <div className="col-md-6 col-xl-3">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                            <p className="text-muted mb-2">
                                Total Bookings
                            </p>
                            <h2 className="fw-bold">{bookings.length}</h2>
                            <span className="text-muted">
                                All customer bookings
                            </span>
                        </div>
                    </div>

                    <div className="col-md-6 col-xl-3">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                            <p className="text-muted mb-2">
                                Confirmed
                            </p>
                            <h2 className="fw-bold" style={{ color: '#16A085' }}>
                                {confirmedBookings}
                            </h2>
                            <span className="text-muted">
                                Successful bookings
                            </span>
                        </div>
                    </div>

                    <div className="col-md-6 col-xl-3">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                            <p className="text-muted mb-2">
                                Cancelled
                            </p>
                            <h2 className="fw-bold text-danger">
                                {cancelledBookings}
                            </h2>
                            <span className="text-muted">
                                Cancelled bookings
                            </span>
                        </div>
                    </div>

                    <div className="col-md-6 col-xl-3">
                        <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
                            <p className="text-muted mb-2">
                                Confirmed Revenue
                            </p>
                            <h2 className="fw-bold" style={{ color: '#16A085' }}>
                                {formatCurrency(totalRevenue)}
                            </h2>
                            <span className="text-muted">
                                From confirmed bookings
                            </span>
                        </div>
                    </div>

                </div>

                {/* Search and Filter */}
                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">

                    <div className="row g-3">

                        <div className="col-lg-8">
                            <input
                                type="text"
                                className="form-control form-control-lg"
                                placeholder="Search customer, email or event..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="col-lg-4">
                            <select
                                className="form-select form-select-lg"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                            >
                                <option value="ALL">All Bookings</option>
                                <option value="CONFIRMED">Confirmed</option>
                                <option value="CANCELLED">Cancelled</option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* Booking Table */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

                    <div className="p-4 border-bottom">
                        <h5 className="fw-bold mb-1" style={{ color: '#101D2B' }}>
                            Customer Booking Records
                        </h5>

                        <p className="text-muted mb-0">
                            Showing {filteredBookings.length} bookings
                        </p>
                    </div>

                    {loading ? (

                        <div className="text-center py-5">
                            <div
                                className="spinner-border"
                                style={{ color: '#16A085' }}
                            />
                            <p className="mt-3 text-muted">
                                Loading bookings...
                            </p>
                        </div>

                    ) : error ? (

                        <div className="text-center py-5">
                            <p className="text-danger">{error}</p>

                            <button
                                onClick={fetchBookings}
                                className="btn text-white"
                                style={{ background: '#16A085' }}
                            >
                                Try Again
                            </button>
                        </div>

                    ) : filteredBookings.length === 0 ? (

                        <div className="text-center py-5">
                            <div style={{ fontSize: '45px' }}>📋</div>

                            <h5 className="fw-bold mt-3">
                                No bookings found
                            </h5>

                            <p className="text-muted">
                                Try changing your search or filter.
                            </p>
                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table align-middle mb-0">

                                <thead style={{ background: '#F4F7F8' }}>
                                <tr>
                                    <th className="p-3">Booking ID</th>
                                    <th className="p-3">Customer</th>
                                    <th className="p-3">Event</th>
                                    <th className="p-3">Tickets</th>
                                    <th className="p-3">Amount</th>
                                    <th className="p-3">Booking Date</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Action</th>
                                </tr>
                                </thead>

                                <tbody>

                                {filteredBookings.map((booking) => (

                                    <tr key={booking.bookingId}>

                                        <td className="p-3 fw-bold">
                                            #{booking.bookingId}
                                        </td>

                                        <td className="p-3">
                                            <div className="fw-semibold">
                                                {booking.customerName || 'Customer'}
                                            </div>

                                            <small className="text-muted">
                                                {booking.customerEmail}
                                            </small>
                                        </td>

                                        <td className="p-3 fw-semibold">
                                            {booking.eventTitle}
                                        </td>

                                        <td className="p-3">
                                            {booking.numberOfTickets}
                                        </td>

                                        <td className="p-3 fw-bold">
                                            {formatCurrency(booking.totalAmount)}
                                        </td>

                                        <td className="p-3">
                                            <small>
                                                {formatDate(booking.bookingDate)}
                                            </small>
                                        </td>

                                        <td className="p-3">
                                                <span
                                                    className={`badge rounded-pill px-3 py-2 ${
                                                        booking.status === 'CONFIRMED'
                                                            ? 'bg-success'
                                                            : 'bg-danger'
                                                    }`}
                                                >
                                                    {booking.status}
                                                </span>
                                        </td>

                                        {/* Admin Cancellation */}
                                        <td className="p-3">

                                            {booking.status === 'CONFIRMED' ? (

                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    disabled={cancellingId === booking.bookingId}
                                                    onClick={() =>
                                                        handleCancelBooking(booking.bookingId)
                                                    }
                                                >
                                                    {cancellingId === booking.bookingId
                                                        ? 'Cancelling...'
                                                        : 'Cancel Booking'}
                                                </button>

                                            ) : (

                                                <span className="text-muted">
                                                        Cancelled
                                                    </span>

                                            )}

                                        </td>

                                    </tr>

                                ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

                {/* Back to Dashboard */}
                <div className="text-center mt-4">
                    <Link
                        to="/admin"
                        className="text-decoration-none fw-semibold"
                        style={{ color: '#16A085' }}
                    >
                        ← Back to Admin Dashboard
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default AdminBookings;
