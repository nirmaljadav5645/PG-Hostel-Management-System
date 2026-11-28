package com.pghms.service;

import com.pghms.dto.request.GenerateRentRequest;
import com.pghms.dto.request.MarkRentPaidRequest;
import com.pghms.dto.response.RentPaymentResponse;
import com.pghms.entity.RentPayment;
import com.pghms.entity.Room;
import com.pghms.entity.User;
import com.pghms.entity.enums.PaymentStatus;
import com.pghms.entity.enums.Role;
import com.pghms.exception.BadRequestException;
import com.pghms.exception.ResourceNotFoundException;
import com.pghms.repository.RentPaymentRepository;
import com.pghms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RentService {

    private final RentPaymentRepository rentPaymentRepository;
    private final UserRepository userRepository;
    private final UserService userService;

    @Transactional
    public List<RentPaymentResponse> generateMonthlyRent(GenerateRentRequest request) {
        List<User> activeTenants = userRepository.findByRoleAndAllocatedRoomIsNotNull(Role.STUDENT);
        if (activeTenants.isEmpty()) {
            throw new BadRequestException("No active tenants found to generate rent");
        }

        List<RentPayment> createdPayments = new ArrayList<>();

        for (User tenant : activeTenants) {
            boolean alreadyExists = rentPaymentRepository.existsByStudentIdAndBillingMonthAndBillingYear(
                    tenant.getId(), request.getBillingMonth(), request.getBillingYear()
            );
            if (alreadyExists) {
                continue;
            }

            Room room = tenant.getAllocatedRoom();
            BigDecimal baseRent = room.getMonthlyRent();
            BigDecimal extra = request.getExtraCharges();
            BigDecimal total = baseRent.add(extra);

            RentPayment payment = RentPayment.builder()
                    .student(tenant)
                    .room(room)
                    .billingMonth(request.getBillingMonth())
                    .billingYear(request.getBillingYear())
                    .baseRent(baseRent)
                    .extraCharges(extra)
                    .totalAmount(total)
                    .dueDate(request.getDueDate())
                    .status(PaymentStatus.UNPAID)
                    .build();

            createdPayments.add(rentPaymentRepository.save(payment));
        }

        if (createdPayments.isEmpty()) {
            throw new BadRequestException("Rent has already been generated for all active tenants for "
                    + request.getBillingMonth() + "/" + request.getBillingYear());
        }

        return createdPayments.stream().map(this::mapToResponse).toList();
    }

    @Transactional
    public RentPaymentResponse markAsPaid(Long paymentId, MarkRentPaidRequest request) {
        RentPayment payment = rentPaymentRepository.findById(paymentId)
                .orElseThrow(() -> new ResourceNotFoundException("Rent record not found with id: " + paymentId));

        if (payment.getStatus() == PaymentStatus.PAID) {
            throw new BadRequestException("This rent record is already marked as PAID");
        }

        payment.setStatus(PaymentStatus.PAID);
        payment.setPaymentMode(request.getPaymentMode());
        payment.setTransactionReference(request.getTransactionReference());
        payment.setPaymentDate(request.getPaymentDate() != null ? request.getPaymentDate() : LocalDate.now());
        payment.setReceiptNumber(String.format(
                "RCPT-%d%02d-%04d",
                payment.getBillingYear(),
                payment.getBillingMonth(),
                payment.getId()
        ));

        return mapToResponse(rentPaymentRepository.save(payment));
    }

    @Transactional(readOnly = true)
    public List<RentPaymentResponse> getAllPayments(PaymentStatus status) {
        List<RentPayment> list = (status != null)
                ? rentPaymentRepository.findByStatusOrderByDueDateAsc(status)
                : rentPaymentRepository.findAllByOrderByBillingYearDescBillingMonthDesc();

        return list.stream().map(this::mapToResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<RentPaymentResponse> getMyPayments(String studentEmail) {
        User student = userService.getByEmail(studentEmail);
        return rentPaymentRepository
                .findByStudentIdOrderByBillingYearDescBillingMonthDesc(student.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private RentPaymentResponse mapToResponse(RentPayment p) {
        return RentPaymentResponse.builder()
                .id(p.getId())
                .studentId(p.getStudent().getId())
                .studentName(p.getStudent().getFullName())
                .studentEmail(p.getStudent().getEmail())
                .roomNumber(p.getRoom().getRoomNumber())
                .billingMonth(p.getBillingMonth())
                .billingYear(p.getBillingYear())
                .baseRent(p.getBaseRent())
                .extraCharges(p.getExtraCharges())
                .totalAmount(p.getTotalAmount())
                .dueDate(p.getDueDate())
                .status(p.getStatus())
                .paymentMode(p.getPaymentMode())
                .transactionReference(p.getTransactionReference())
                .paymentDate(p.getPaymentDate())
                .receiptNumber(p.getReceiptNumber())
                .createdAt(p.getCreatedAt())
                .build();
    }
}
