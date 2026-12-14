
package com.eventhub.service;

import com.eventhub.entity.Booking;
import com.eventhub.entity.Event;
import com.eventhub.entity.User;
import com.eventhub.repository.BookingRepository;
import com.eventhub.repository.EventRepository;
import com.eventhub.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public BookingService(
            BookingRepository bookingRepository,
            EventRepository eventRepository,
            UserRepository userRepository) {

        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Booking bookTickets(
            Long userId,
            Long eventId,
            Integer numberOfTickets) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Event event = eventRepository.findByIdForUpdate(eventId)
                .orElseThrow(() ->
                        new RuntimeException("Event not found"));

        if (numberOfTickets == null || numberOfTickets <= 0) {
            throw new RuntimeException(
                    "Ticket quantity must be greater than zero");
        }

        if (numberOfTickets > 10) {
            throw new RuntimeException(
                    "You can book a maximum of 10 tickets at a time");
        }

        if (event.getAvailableSeats() < numberOfTickets) {
            throw new RuntimeException("Not enough seats available");
        }

        event.setAvailableSeats(
                event.getAvailableSeats() - numberOfTickets
        );

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setEvent(event);
        booking.setNumberOfTickets(numberOfTickets);
        booking.setTotalAmount(
                event.getTicketPrice() * numberOfTickets
        );
        booking.setStatus("CONFIRMED");

        eventRepository.save(event);

        return bookingRepository.save(booking);
    }

    public List<Booking> getUserBookings(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    // NEW: Retrieve all bookings for admin
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Transactional
    public Booking cancelBooking(Long bookingId, Long userId) {

        Booking booking = bookingRepository
                .findByIdAndUserId(bookingId, userId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        if ("CANCELLED".equals(booking.getStatus())) {
            throw new RuntimeException(
                    "Booking is already cancelled");
        }

        Event event = booking.getEvent();

        event.setAvailableSeats(
                event.getAvailableSeats()
                        + booking.getNumberOfTickets()
        );

        booking.setStatus("CANCELLED");

        eventRepository.save(event);

        return bookingRepository.save(booking);
    }
    public Booking cancelBookingByAdmin(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        if ("CANCELLED".equals(booking.getStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }

        Event event = booking.getEvent();

        event.setAvailableSeats(
                event.getAvailableSeats() + booking.getNumberOfTickets()
        );

        eventRepository.save(event);

        booking.setStatus("CANCELLED");

        return bookingRepository.save(booking);
    }
}
