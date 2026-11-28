package com.pghms.service;

import com.pghms.dto.request.ComplaintCreateRequest;
import com.pghms.dto.request.ComplaintUpdateRequest;
import com.pghms.dto.response.ComplaintResponse;
import com.pghms.entity.Complaint;
import com.pghms.entity.User;
import com.pghms.entity.enums.ComplaintStatus;
import com.pghms.exception.ResourceNotFoundException;
import com.pghms.repository.ComplaintRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserService userService;

    @Transactional
    public ComplaintResponse raiseComplaint(String studentEmail, ComplaintCreateRequest request) {
        User student = userService.getByEmail(studentEmail);

        Complaint complaint = Complaint.builder()
                .student(student)
                .category(request.getCategory())
                .title(request.getTitle().trim())
                .description(request.getDescription().trim())
                .status(ComplaintStatus.OPEN)
                .build();

        return mapToResponse(complaintRepository.save(complaint));
    }

    @Transactional(readOnly = true)
    public List<ComplaintResponse> getMyComplaints(String studentEmail) {
        User student = userService.getByEmail(studentEmail);
        return complaintRepository.findByStudentIdOrderByCreatedAtDesc(student.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ComplaintResponse> getAllComplaints(ComplaintStatus status) {
        List<Complaint> list = (status != null)
                ? complaintRepository.findByStatusOrderByCreatedAtDesc(status)
                : complaintRepository.findAllByOrderByCreatedAtDesc();

        return list.stream().map(this::mapToResponse).toList();
    }

    @Transactional
    public ComplaintResponse updateComplaint(Long id, ComplaintUpdateRequest request) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with id: " + id));

        complaint.setStatus(request.getStatus());
        complaint.setAdminRemark(request.getAdminRemark());

        return mapToResponse(complaintRepository.save(complaint));
    }

    private ComplaintResponse mapToResponse(Complaint c) {
        User student = c.getStudent();
        String roomNo = student.getAllocatedRoom() != null
                ? student.getAllocatedRoom().getRoomNumber()
                : "Not Assigned";

        return ComplaintResponse.builder()
                .id(c.getId())
                .studentId(student.getId())
                .studentName(student.getFullName())
                .roomNumber(roomNo)
                .category(c.getCategory())
                .title(c.getTitle())
                .description(c.getDescription())
                .status(c.getStatus())
                .adminRemark(c.getAdminRemark())
                .createdAt(c.getCreatedAt())
                .updatedAt(c.getUpdatedAt())
                .build();
    }
}
