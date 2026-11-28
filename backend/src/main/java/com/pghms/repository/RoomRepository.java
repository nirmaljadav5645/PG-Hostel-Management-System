package com.pghms.repository;

import com.pghms.entity.Room;
import com.pghms.entity.enums.RoomStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {
    boolean existsByRoomNumber(String roomNumber);
    List<Room> findByStatusOrderByFloorAscRoomNumberAsc(RoomStatus status);
    List<Room> findAllByOrderByFloorAscRoomNumberAsc();
}
