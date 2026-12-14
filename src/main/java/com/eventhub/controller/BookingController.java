
package com.eventhub.controller;
import com.eventhub.dto.AdminBookingResponse;
import com.eventhub.entity.User;
import com.eventhub.entity.Booking;
import com.eventhub.dto.BookingResponse;
import com.eventhub.entity.Booking;
import com.eventhub.entity.User;
import com.eventhub.repository.UserRepository;
import com.eventhub.service.BookingService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingService bookingService;
    private final UserRepository userRepository;

    public BookingController(
            BookingService bookingService,
            UserRepository userRepository) {
        this.bookingService = bookingService;
        this.userRepository = userRepository;
    }

    private User getLoggedInUser(Authentication authentication) {
        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    private BookingResponse convertToResponse(Booking booking) {
        return new BookingResponse(
                booking.getId(),
                booking.getUser().getId(),
                booking.getEvent().getId(),
                booking.getEvent().getTitle(),
                booking.getNumberOfTickets(),
                booking.getTotalAmount(),
                booking.getStatus(),
                booking.getBookingDate()
        );
    }

    @PostMapping("/book")
    public ResponseEntity<BookingResponse> bookTickets(
            Authentication authentication,
            @RequestParam Long eventId,
            @RequestParam Integer numberOfTickets) {

        User user = getLoggedInUser(authentication);

        Booking booking = bookingService.bookTickets(
                user.getId(),
                eventId,
                numberOfTickets
        );

        return ResponseEntity.ok(convertToResponse(booking));
    }

    @GetMapping("/my")
    public ResponseEntity<List<BookingResponse>> getMyBookings(
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        List<BookingResponse> bookings =
                bookingService.getUserBookings(user.getId())
                        .stream()
                        .map(this::convertToResponse)
                        .toList();

        return ResponseEntity.ok(bookings);
    }

    @PutMapping("/cancel/{bookingId}")
    public ResponseEntity<BookingResponse> cancelBooking(
            @PathVariable Long bookingId,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        Booking booking = bookingService.cancelBooking(
                bookingId,
                user.getId()
        );

        return ResponseEntity.ok(convertToResponse(booking));
    }
    @PutMapping("/admin/cancel/{bookingId}")
    public ResponseEntity<?> cancelBookingByAdmin(
            @PathVariable Long bookingId,
            Authentication authentication) {

        User admin = getLoggedInUser(authentication);

        if (!"ADMIN".equals(admin.getRole())) {
            return ResponseEntity.status(403)
                    .body("Only admins can cancel bookings");
        }

        Booking booking = bookingService.cancelBookingByAdmin(bookingId);

        return ResponseEntity.ok(
                convertToAdminResponse(booking)
        );
    }
    private AdminBookingResponse convertToAdminResponse(Booking booking) {

        User user = booking.getUser();

        String customerName = user.getFirstName() + " "
                + user.getLastName();

        return new AdminBookingResponse(
                booking.getId(),
                user.getId(),
                customerName,
                user.getEmail(),
                booking.getEvent().getTitle(),
                booking.getNumberOfTickets(),
                booking.getTotalAmount(),
                booking.getStatus(),
                booking.getBookingDate()
        );
    }

}
