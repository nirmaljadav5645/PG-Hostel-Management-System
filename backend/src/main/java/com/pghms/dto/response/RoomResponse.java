package com.pghms.dto.response;

import com.pghms.entity.enums.RoomStatus;
import com.pghms.entity.enums.RoomType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class RoomResponse {
    private Long id;
    private String roomNumber;
    private Integer floor;
    private RoomType roomType;
    private Integer totalCapacity;
    private Integer occupiedBeds;
    private Integer availableBeds;
    private BigDecimal monthlyRent;
    private String amenities;
    private String description;
    private RoomStatus status;
    private List<TenantSummaryResponse> tenants;
}
