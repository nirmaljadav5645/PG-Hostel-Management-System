package com.pghms.service;

import com.pghms.dto.response.AdminDashboardSummaryResponse;
import com.pghms.entity.Room;
import com.pghms.entity.enums.BookingStatus;
import com.pghms.entity.enums.ComplaintStatus;
import com.pghms.entity.enums.PaymentStatus;
import com.pghms.repository.BookingRequestRepository;
import com.pghms.repository.ComplaintRepository;
import com.pghms.repository.RentPaymentRepository;
import com.pghms.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final RoomRepository roomRepository;
    private final BookingRequestRepository bookingRequestRepository;
    private final RentPaymentRepository rentPaymentRepository;
    private final ComplaintRepository complaintRepository;

    @Transactional(readOnly = true)
    public AdminDashboardSummaryResponse getAdminSummary() {
        List<Room> rooms = roomRepository.findAll();

        long totalRooms = rooms.size();
        long totalCapacity = rooms.stream().mapToLong(Room::getTotalCapacity).sum();
        long occupiedBeds = rooms.stream().mapToLong(Room::getOccupiedBeds).sum();
        long vacantBeds = totalCapacity - occupiedBeds;

        long pendingBookings = bookingRequestRepository.countByStatus(BookingStatus.PENDING);
        long unpaidRentCount = rentPaymentRepository.countByStatus(PaymentStatus.UNPAID);
        long openComplaints = complaintRepository.countByStatus(ComplaintStatus.OPEN);

        return AdminDashboardSummaryResponse.builder()
                .totalRooms(totalRooms)
                .totalCapacity(totalCapacity)
                .occupiedBeds(occupiedBeds)
                .vacantBeds(vacantBeds)
                .pendingBookings(pendingBookings)
                .unpaidRentCount(unpaidRentCount)
                .openComplaints(openComplaints)
                .build();
    }
}
