package com.pghms.controller;

import com.pghms.dto.request.UpdateProfileRequest;
import com.pghms.dto.response.RoomResponse;
import com.pghms.dto.response.UserProfileResponse;
import com.pghms.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    @PreAuthorize("hasAnyRole('ADMIN', 'STUDENT')")
    public ResponseEntity<UserProfileResponse> getMyProfile(Authentication auth) {
        return ResponseEntity.ok(userService.getMyProfile(auth.getName()));
    }

    @PutMapping("/me")
    @PreAuthorize("hasAnyRole('ADMIN', 'STUDENT')")
    public ResponseEntity<UserProfileResponse> updateMyProfile(
            Authentication auth,
            @Valid @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(userService.updateMyProfile(auth.getName(), request));
    }

    @GetMapping("/my-room")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<RoomResponse> getMyRoomDetails(Authentication auth) {
        return ResponseEntity.ok(userService.getMyRoomDetails(auth.getName()));
    }

    @GetMapping("/students")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserProfileResponse>> getAllStudents() {
        return ResponseEntity.ok(userService.getAllStudents());
    }

    @PostMapping("/students/{studentId}/vacate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserProfileResponse> vacateStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(userService.vacateStudent(studentId));
    }
}
