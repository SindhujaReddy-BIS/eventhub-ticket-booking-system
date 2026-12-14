
package com.eventhub.repository;
import java.util.Optional;
import com.eventhub.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);
    Optional<Booking> findByIdAndUserId(Long bookingId, Long userId);
    List<Booking> findByEventId(Long eventId);

}
