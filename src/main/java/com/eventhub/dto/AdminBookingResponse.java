
package com.eventhub.dto;

import java.time.LocalDateTime;

public class AdminBookingResponse {

    private Long bookingId;
    private Long userId;
    private String customerName;
    private String customerEmail;
    private String eventTitle;
    private Integer numberOfTickets;
    private Double totalAmount;
    private String status;
    private LocalDateTime bookingDate;

    public AdminBookingResponse(
            Long bookingId,
            Long userId,
            String customerName,
            String customerEmail,
            String eventTitle,
            Integer numberOfTickets,
            Double totalAmount,
            String status,
            LocalDateTime bookingDate) {

        this.bookingId = bookingId;
        this.userId = userId;
        this.customerName = customerName;
        this.customerEmail = customerEmail;
        this.eventTitle = eventTitle;
        this.numberOfTickets = numberOfTickets;
        this.totalAmount = totalAmount;
        this.status = status;
        this.bookingDate = bookingDate;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public Long getUserId() {
        return userId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getCustomerEmail() {
        return customerEmail;
    }

    public String getEventTitle() {
        return eventTitle;
    }

    public Integer getNumberOfTickets() {
        return numberOfTickets;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getBookingDate() {
        return bookingDate;
    }
}
