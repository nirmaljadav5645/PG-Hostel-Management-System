package com.pghms.dto.request;

import com.pghms.entity.enums.PaymentMode;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MarkRentPaidRequest {

    @NotNull(message = "Payment mode is required")
    private PaymentMode paymentMode;

    private String transactionReference;
    private LocalDate paymentDate;
}
