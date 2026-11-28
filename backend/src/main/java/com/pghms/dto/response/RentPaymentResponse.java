package com.pghms.dto.response;

import com.pghms.entity.enums.PaymentMode;
import com.pghms.entity.enums.PaymentStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class RentPaymentResponse {
    private Long id;
    private Long studentId;
    private String studentName;
    private String studentEmail;
    private String roomNumber;
    private Integer billingMonth;
    private Integer billingYear;
    private BigDecimal baseRent;
    private BigDecimal extraCharges;
    private BigDecimal totalAmount;
    private LocalDate dueDate;
    private PaymentStatus status;
    private PaymentMode paymentMode;
    private String transactionReference;
    private LocalDate paymentDate;
    private String receiptNumber;
    private LocalDateTime createdAt;
}
