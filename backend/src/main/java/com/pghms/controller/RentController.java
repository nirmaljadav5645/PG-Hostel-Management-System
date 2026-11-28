package com.pghms.controller;

import com.pghms.dto.request.GenerateRentRequest;
import com.pghms.dto.request.MarkRentPaidRequest;
import com.pghms.dto.response.RentPaymentResponse;
import com.pghms.entity.enums.PaymentStatus;
import com.pghms.service.RentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rents")
@RequiredArgsConstructor
public class RentController {

    private final RentService rentService;

    @PostMapping("/generate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<RentPaymentResponse>> generateMonthlyRent(
            @Valid @RequestBody GenerateRentRequest request) {
        return new ResponseEntity<>(rentService.generateMonthlyRent(request), HttpStatus.CREATED);
    }

    @PutMapping("/{paymentId}/pay")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RentPaymentResponse> markAsPaid(
            @PathVariable Long paymentId,
            @Valid @RequestBody MarkRentPaidRequest request) {
        return ResponseEntity.ok(rentService.markAsPaid(paymentId, request));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<RentPaymentResponse>> getAllPayments(
            @RequestParam(required = false) PaymentStatus status) {
        return ResponseEntity.ok(rentService.getAllPayments(status));
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<RentPaymentResponse>> getMyPayments(Authentication auth) {
        return ResponseEntity.ok(rentService.getMyPayments(auth.getName()));
    }
}
