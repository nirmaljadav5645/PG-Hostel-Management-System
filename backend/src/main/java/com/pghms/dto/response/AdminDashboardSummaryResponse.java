package com.pghms.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminDashboardSummaryResponse {
    private long totalRooms;
    private long totalCapacity;
    private long occupiedBeds;
    private long vacantBeds;
    private long pendingBookings;
    private long unpaidRentCount;
    private long openComplaints;
}
