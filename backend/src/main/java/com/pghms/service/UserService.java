package com.pghms.service;

import com.pghms.dto.request.UpdateProfileRequest;
import com.pghms.dto.response.RoomResponse;
import com.pghms.dto.response.TenantSummaryResponse;
import com.pghms.dto.response.UserProfileResponse;
import com.pghms.entity.BookingRequest;
import com.pghms.entity.Room;
import com.pghms.entity.User;
import com.pghms.entity.enums.BookingStatus;
import com.pghms.entity.enums.Role;
import com.pghms.exception.BadRequestException;
import com.pghms.exception.ResourceNotFoundException;
import com.pghms.repository.BookingRequestRepository;
import com.pghms.repository.RoomRepository;
import com.pghms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final RoomRepository roomRepository;
    private final BookingRequestRepository bookingRequestRepository;

    public User getByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getMyProfile(String email) {
        User user = getByEmail(email);
        return mapToProfileResponse(user);
    }

    @Transactional
    public UserProfileResponse updateMyProfile(String email, UpdateProfileRequest request) {
        User user = getByEmail(email);
        user.setFullName(request.getFullName().trim());
        user.setPhone(request.getPhone().trim());
        user.setEmergencyContact(request.getEmergencyContact());
        user.setCollegeOrCompany(request.getCollegeOrCompany());
        user.setIdProofNumber(request.getIdProofNumber());

        return mapToProfileResponse(userRepository.save(user));
    }

    @Transactional(readOnly = true)
    public RoomResponse getMyRoomDetails(String email) {
        User student = getByEmail(email);
        Room room = student.getAllocatedRoom();
        if (room == null) {
            throw new ResourceNotFoundException("You have not been allocated a room yet");
        }

        List<TenantSummaryResponse> roommates = userRepository.findByAllocatedRoomId(room.getId())
                .stream()
                .map(this::mapToTenantSummary)
                .toList();

        return RoomResponse.builder()
                .id(room.getId())
                .roomNumber(room.getRoomNumber())
                .floor(room.getFloor())
                .roomType(room.getRoomType())
                .totalCapacity(room.getTotalCapacity())
                .occupiedBeds(room.getOccupiedBeds())
                .availableBeds(room.getTotalCapacity() - room.getOccupiedBeds())
                .monthlyRent(room.getMonthlyRent())
                .amenities(room.getAmenities())
                .description(room.getDescription())
                .status(room.getStatus())
                .tenants(roommates)
                .build();
    }

    @Transactional(readOnly = true)
    public List<UserProfileResponse> getAllStudents() {
        return userRepository.findByRole(Role.STUDENT)
                .stream()
                .map(this::mapToProfileResponse)
                .toList();
    }

    @Transactional
    public UserProfileResponse vacateStudent(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + studentId));

        Room room = student.getAllocatedRoom();
        if (room == null) {
            throw new BadRequestException("Student is not currently assigned to any room");
        }

        room.setOccupiedBeds(Math.max(0, room.getOccupiedBeds() - 1));
        room.recalculateStatus();
        roomRepository.save(room);

        student.setAllocatedRoom(null);
        student.setCheckInDate(null);
        User updatedStudent = userRepository.save(student);

        List<BookingRequest> bookings = bookingRequestRepository.findByStudentIdOrderByRequestedAtDesc(studentId);
        bookings.stream()
                .filter(b -> b.getStatus() == BookingStatus.APPROVED)
                .findFirst()
                .ifPresent(b -> {
                    b.setStatus(BookingStatus.VACATED);
                    bookingRequestRepository.save(b);
                });

        return mapToProfileResponse(updatedStudent);
    }

    public TenantSummaryResponse mapToTenantSummary(User user) {
        return TenantSummaryResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .collegeOrCompany(user.getCollegeOrCompany())
                .checkInDate(user.getCheckInDate())
                .build();
    }

    public UserProfileResponse mapToProfileResponse(User user) {
        Room room = user.getAllocatedRoom();
        return UserProfileResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .emergencyContact(user.getEmergencyContact())
                .collegeOrCompany(user.getCollegeOrCompany())
                .idProofNumber(user.getIdProofNumber())
                .role(user.getRole())
                .allocatedRoomId(room != null ? room.getId() : null)
                .allocatedRoomNumber(room != null ? room.getRoomNumber() : null)
                .monthlyRent(room != null ? room.getMonthlyRent() : null)
                .checkInDate(user.getCheckInDate())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
