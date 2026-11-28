package com.pghms.dto.response;

import com.pghms.entity.enums.BookingStatus;
import com.pghms.entity.enums.RoomType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class BookingResponse {
    private Long id;
    private Long studentId;
    private String studentName;
    private String studentEmail;
    private String studentPhone;
    private Long roomId;
    private String roomNumber;
    private RoomType roomType;
    private BigDecimal monthlyRent;
    private LocalDate preferredMoveInDate;
    private String studentRemarks;
    private String adminRemarks;
    private BookingStatus status;
    private LocalDateTime requestedAt;
    private LocalDateTime processedAt;
}
