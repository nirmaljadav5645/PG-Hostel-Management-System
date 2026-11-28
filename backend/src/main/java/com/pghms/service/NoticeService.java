package com.pghms.service;

import com.pghms.dto.request.NoticeRequest;
import com.pghms.dto.response.NoticeResponse;
import com.pghms.entity.Notice;
import com.pghms.entity.User;
import com.pghms.exception.ResourceNotFoundException;
import com.pghms.repository.NoticeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NoticeService {

    private final NoticeRepository noticeRepository;
    private final UserService userService;

    @Transactional(readOnly = true)
    public List<NoticeResponse> getActiveNotices() {
        return noticeRepository.findByActiveTrueOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<NoticeResponse> getAllNotices() {
        return noticeRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional
    public NoticeResponse createNotice(String adminEmail, NoticeRequest request) {
        User admin = userService.getByEmail(adminEmail);

        Notice notice = Notice.builder()
                .title(request.getTitle().trim())
                .content(request.getContent().trim())
                .category(request.getCategory().trim().toUpperCase())
                .active(request.getActive() != null ? request.getActive() : true)
                .postedBy(admin)
                .build();

        return mapToResponse(noticeRepository.save(notice));
    }

    @Transactional
    public NoticeResponse updateNotice(Long id, NoticeRequest request) {
        Notice notice = findNoticeOrThrow(id);
        notice.setTitle(request.getTitle().trim());
        notice.setContent(request.getContent().trim());
        notice.setCategory(request.getCategory().trim().toUpperCase());
        if (request.getActive() != null) {
            notice.setActive(request.getActive());
        }

        return mapToResponse(noticeRepository.save(notice));
    }

    @Transactional
    public void deleteNotice(Long id) {
        Notice notice = findNoticeOrThrow(id);
        noticeRepository.delete(notice);
    }

    private Notice findNoticeOrThrow(Long id) {
        return noticeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notice not found with id: " + id));
    }

    private NoticeResponse mapToResponse(Notice n) {
        return NoticeResponse.builder()
                .id(n.getId())
                .title(n.getTitle())
                .content(n.getContent())
                .category(n.getCategory())
                .active(n.isActive())
                .postedByName(n.getPostedBy() != null ? n.getPostedBy().getFullName() : "Admin")
                .createdAt(n.getCreatedAt())
                .updatedAt(n.getUpdatedAt())
                .build();
    }
}
