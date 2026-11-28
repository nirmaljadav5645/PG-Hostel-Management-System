package com.pghms.dto.request;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class BookingCreateRequest {

    @NotNull(message = "Room ID is required")
    private Long roomId;

    @NotNull(message = "Preferred move-in date is required")
    @FutureOrPresent(message = "Move-in date cannot be in the past")
    private LocalDate preferredMoveInDate;

    private String studentRemarks;
}
