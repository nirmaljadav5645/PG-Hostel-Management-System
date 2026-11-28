package com.pghms.service;

import com.pghms.dto.request.RoomRequest;
import com.pghms.dto.response.RoomResponse;
import com.pghms.dto.response.TenantSummaryResponse;
import com.pghms.entity.Room;
import com.pghms.entity.enums.RoomStatus;
import com.pghms.exception.BadRequestException;
import com.pghms.exception.ResourceNotFoundException;
import com.pghms.repository.RoomRepository;
import com.pghms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final UserService userService;

    @Transactional(readOnly = true)
    public List<RoomResponse> getAllRoomsPublic(boolean onlyAvailable) {
        List<Room> rooms = onlyAvailable
                ? roomRepository.findByStatusOrderByFloorAscRoomNumberAsc(RoomStatus.AVAILABLE)
                : roomRepository.findAllByOrderByFloorAscRoomNumberAsc();

        return rooms.stream()
                .map(room -> mapToRoomResponse(room, false))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<RoomResponse> getAllRoomsWithTenants() {
        return roomRepository.findAllByOrderByFloorAscRoomNumberAsc()
                .stream()
                .map(room -> mapToRoomResponse(room, true))
                .toList();
    }

    @Transactional(readOnly = true)
    public RoomResponse getRoomById(Long id, boolean includeTenants) {
        Room room = findRoomOrThrow(id);
        return mapToRoomResponse(room, includeTenants);
    }

    @Transactional
    public RoomResponse createRoom(RoomRequest request) {
        String roomNo = request.getRoomNumber().trim();
        if (roomRepository.existsByRoomNumber(roomNo)) {
            throw new BadRequestException("Room number " + roomNo + " already exists");
        }

        Room room = Room.builder()
                .roomNumber(roomNo)
                .floor(request.getFloor())
                .roomType(request.getRoomType())
                .totalCapacity(request.getTotalCapacity())
                .occupiedBeds(0)
                .monthlyRent(request.getMonthlyRent())
                .amenities(request.getAmenities())
                .description(request.getDescription())
                .status(RoomStatus.AVAILABLE)
                .build();

        return mapToRoomResponse(roomRepository.save(room), true);
    }

    @Transactional
    public RoomResponse updateRoom(Long id, RoomRequest request) {
        Room room = findRoomOrThrow(id);
        String newRoomNo = request.getRoomNumber().trim();

        if (!room.getRoomNumber().equalsIgnoreCase(newRoomNo)
                && roomRepository.existsByRoomNumber(newRoomNo)) {
            throw new BadRequestException("Room number " + newRoomNo + " already exists");
        }

        if (request.getTotalCapacity() < room.getOccupiedBeds()) {
            throw new BadRequestException(
                    "Total capacity cannot be less than currently occupied beds (" + room.getOccupiedBeds() + ")"
            );
        }

        room.setRoomNumber(newRoomNo);
        room.setFloor(request.getFloor());
        room.setRoomType(request.getRoomType());
        room.setTotalCapacity(request.getTotalCapacity());
        room.setMonthlyRent(request.getMonthlyRent());
        room.setAmenities(request.getAmenities());
        room.setDescription(request.getDescription());
        room.recalculateStatus();

        return mapToRoomResponse(roomRepository.save(room), true);
    }

    @Transactional
    public void deleteRoom(Long id) {
        Room room = findRoomOrThrow(id);
        if (room.getOccupiedBeds() > 0) {
            throw new BadRequestException("Cannot delete an occupied room. Vacate all tenants first.");
        }
        roomRepository.delete(room);
    }

    public Room findRoomOrThrow(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
    }

    private RoomResponse mapToRoomResponse(Room room, boolean includeTenants) {
        List<TenantSummaryResponse> tenants = includeTenants
                ? userRepository.findByAllocatedRoomId(room.getId())
                        .stream()
                        .map(userService::mapToTenantSummary)
                        .toList()
                : Collections.emptyList();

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
                .tenants(tenants)
                .build();
    }
}
