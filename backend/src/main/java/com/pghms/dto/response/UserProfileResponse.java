package com.pghms.dto.response;

import com.pghms.entity.enums.Role;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class UserProfileResponse {
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String emergencyContact;
    private String collegeOrCompany;
    private String idProofNumber;
    private Role role;
    private Long allocatedRoomId;
    private String allocatedRoomNumber;
    private BigDecimal monthlyRent;
    private LocalDate checkInDate;
    private LocalDateTime createdAt;
}
