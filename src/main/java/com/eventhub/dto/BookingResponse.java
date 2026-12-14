package com.eventhub.dto;

import java.time.LocalDateTime;

public class BookingResponse {

    private Long id;
    private Long userId;
    private Long eventId;
    private String eventTitle;
    private Integer numberOfTickets;
    private Double totalAmount;
    private String status;
    private LocalDateTime bookingDate;

    public BookingResponse(Long id, Long userId, Long eventId,
                           String eventTitle, Integer numberOfTickets,
                           Double totalAmount, String status,
                           LocalDateTime bookingDate) {

        this.id = id;
        this.userId = userId;
        this.eventId = eventId;
        this.eventTitle = eventTitle;
        this.numberOfTickets = numberOfTickets;
        this.totalAmount = totalAmount;
        this.status = status;
        this.bookingDate = bookingDate;
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public Long getEventId() { return eventId; }
    public String getEventTitle() { return eventTitle; }
    public Integer getNumberOfTickets() { return numberOfTickets; }
    public Double getTotalAmount() { return totalAmount; }
    public String getStatus() { return status; }
    public LocalDateTime getBookingDate() { return bookingDate; }
}