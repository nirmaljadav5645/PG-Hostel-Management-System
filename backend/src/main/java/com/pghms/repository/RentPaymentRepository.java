package com.pghms.repository;

import com.pghms.entity.RentPayment;
import com.pghms.entity.enums.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RentPaymentRepository extends JpaRepository<RentPayment, Long> {
    List<RentPayment> findByStudentIdOrderByBillingYearDescBillingMonthDesc(Long studentId);
    List<RentPayment> findAllByOrderByBillingYearDescBillingMonthDesc();
    List<RentPayment> findByStatusOrderByDueDateAsc(PaymentStatus status);
    boolean existsByStudentIdAndBillingMonthAndBillingYear(
            Long studentId, Integer billingMonth, Integer billingYear
    );
    long countByStatus(PaymentStatus status);
}
