package com.pghms.dto.response;

import com.pghms.entity.enums.ComplaintCategory;
import com.pghms.entity.enums.ComplaintStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ComplaintResponse {
    private Long id;
    private Long studentId;
    private String studentName;
    private String roomNumber;
    private ComplaintCategory category;
    private String title;
    private String description;
    private ComplaintStatus status;
    private String adminRemark;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
