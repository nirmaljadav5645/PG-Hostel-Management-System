package com.pghms.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class NoticeRequest {

    @NotBlank(message = "Notice title is required")
    private String title;

    @NotBlank(message = "Notice content is required")
    private String content;

    @NotBlank(message = "Category is required")
    private String category;

    private Boolean active = true;
}
