package com.pghms.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class TenantSummaryResponse {
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String collegeOrCompany;
    private LocalDate checkInDate;
}
