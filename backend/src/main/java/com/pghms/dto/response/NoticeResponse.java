package com.pghms.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class NoticeResponse {
    private Long id;
    private String title;
    private String content;
    private String category;
    private boolean active;
    private String postedByName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
