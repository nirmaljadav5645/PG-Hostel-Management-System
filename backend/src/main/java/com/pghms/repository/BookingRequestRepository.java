package com.pghms.repository;

import com.pghms.entity.BookingRequest;
import com.pghms.entity.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRequestRepository extends JpaRepository<BookingRequest, Long> {
    List<BookingRequest> findByStudentIdOrderByRequestedAtDesc(Long studentId);
    List<BookingRequest> findByStatusOrderByRequestedAtAsc(BookingStatus status);
    List<BookingRequest> findAllByOrderByRequestedAtDesc();
    boolean existsByStudentIdAndStatus(Long studentId, BookingStatus status);
    long countByStatus(BookingStatus status);
}
