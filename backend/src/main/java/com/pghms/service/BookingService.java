package com.pghms.service;

import com.pghms.dto.request.BookingCreateRequest;
import com.pghms.dto.request.BookingDecisionRequest;
import com.pghms.dto.response.BookingResponse;
import com.pghms.entity.BookingRequest;
import com.pghms.entity.Room;
import com.pghms.entity.User;
import com.pghms.entity.enums.BookingStatus;
import com.pghms.exception.BadRequestException;
import com.pghms.exception.ResourceNotFoundException;
import com.pghms.exception.RoomFullException;
import com.pghms.repository.BookingRequestRepository;
import com.pghms.repository.RoomRepository;
import com.pghms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRequestRepository bookingRequestRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final UserService userService;

    @Transactional
    public BookingResponse applyForRoom(String studentEmail, BookingCreateRequest request) {
        User student = userService.getByEmail(studentEmail);

        if (student.getAllocatedRoom() != null) {
            throw new BadRequestException("You already have an allocated room ("
                    + student.getAllocatedRoom().getRoomNumber() + ")");
        }

        if (bookingRequestRepository.existsByStudentIdAndStatus(student.getId(), BookingStatus.PENDING)) {
            throw new BadRequestException("You already have a pending booking request");
        }

        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + request.getRoomId()));

        if (room.getOccupiedBeds() >= room.getTotalCapacity()) {
            throw new RoomFullException("Room " + room.getRoomNumber() + " is already full");
        }

        BookingRequest booking = BookingRequest.builder()
                .student(student)
                .room(room)
                .preferredMoveInDate(request.getPreferredMoveInDate())
                .studentRemarks(request.getStudentRemarks())
                .status(BookingStatus.PENDING)
                .build();

        return mapToResponse(bookingRequestRepository.save(booking));
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getMyBookings(String studentEmail) {
        User student = userService.getByEmail(studentEmail);
        return bookingRequestRepository.findByStudentIdOrderByRequestedAtDesc(student.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getAllBookings(BookingStatus status) {
        List<BookingRequest> list = (status != null)
                ? bookingRequestRepository.findByStatusOrderByRequestedAtAsc(status)
                : bookingRequestRepository.findAllByOrderByRequestedAtDesc();

        return list.stream().map(this::mapToResponse).toList();
    }

    @Transactional
    public BookingResponse approveBooking(Long bookingId, BookingDecisionRequest request) {
        BookingRequest booking = findBookingOrThrow(bookingId);

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new BadRequestException("Only PENDING booking requests can be approved");
        }

        User student = booking.getStudent();
        if (student.getAllocatedRoom() != null) {
            throw new BadRequestException("Student is already assigned to room "
                    + student.getAllocatedRoom().getRoomNumber());
        }

        Room room = booking.getRoom();
        if (room.getOccupiedBeds() >= room.getTotalCapacity()) {
            throw new RoomFullException("Cannot approve: Room " + room.getRoomNumber() + " has reached full capacity");
        }

        room.setOccupiedBeds(room.getOccupiedBeds() + 1);
        room.recalculateStatus();
        roomRepository.save(room);

        student.setAllocatedRoom(room);
        student.setCheckInDate(booking.getPreferredMoveInDate());
        userRepository.save(student);

        booking.setStatus(BookingStatus.APPROVED);
        booking.setAdminRemarks(request != null ? request.getAdminRemarks() : null);
        booking.setProcessedAt(LocalDateTime.now());

        return mapToResponse(bookingRequestRepository.save(booking));
    }

    @Transactional
    public BookingResponse rejectBooking(Long bookingId, BookingDecisionRequest request) {
        BookingRequest booking = findBookingOrThrow(bookingId);

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new BadRequestException("Only PENDING booking requests can be rejected");
        }

        booking.setStatus(BookingStatus.REJECTED);
        booking.setAdminRemarks(request != null ? request.getAdminRemarks() : null);
        booking.setProcessedAt(LocalDateTime.now());

        return mapToResponse(bookingRequestRepository.save(booking));
    }

    private BookingRequest findBookingOrThrow(Long id) {
        return bookingRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking request not found with id: " + id));
    }

    private BookingResponse mapToResponse(BookingRequest b) {
        return BookingResponse.builder()
                .id(b.getId())
                .studentId(b.getStudent().getId())
                .studentName(b.getStudent().getFullName())
                .studentEmail(b.getStudent().getEmail())
                .studentPhone(b.getStudent().getPhone())
                .roomId(b.getRoom().getId())
                .roomNumber(b.getRoom().getRoomNumber())
                .roomType(b.getRoom().getRoomType())
                .monthlyRent(b.getRoom().getMonthlyRent())
                .preferredMoveInDate(b.getPreferredMoveInDate())
                .studentRemarks(b.getStudentRemarks())
                .adminRemarks(b.getAdminRemarks())
                .status(b.getStatus())
                .requestedAt(b.getRequestedAt())
                .processedAt(b.getProcessedAt())
                .build();
    }
}
