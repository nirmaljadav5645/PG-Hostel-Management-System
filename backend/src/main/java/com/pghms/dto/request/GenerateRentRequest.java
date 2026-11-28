package com.pghms.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class GenerateRentRequest {

    @NotNull(message = "Billing month is required")
    @Min(value = 1, message = "Month must be between 1 and 12")
    @Max(value = 12, message = "Month must be between 1 and 12")
    private Integer billingMonth;

    @NotNull(message = "Billing year is required")
    @Min(value = 2020, message = "Invalid billing year")
    private Integer billingYear;

    @NotNull(message = "Extra charges are required (use 0 if none)")
    @DecimalMin(value = "0.00", message = "Extra charges cannot be negative")
    private BigDecimal extraCharges;

    @NotNull(message = "Due date is required")
    private LocalDate dueDate;
}
