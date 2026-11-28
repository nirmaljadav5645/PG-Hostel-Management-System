package com.pghms.entity;

import com.pghms.entity.enums.Role;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, unique = true, length = 120)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(length = 20)
    private String phone;

    @Column(length = 20)
    private String emergencyContact;

    @Column(length = 150)
    private String collegeOrCompany;

    @Column(length = 50)
    private String idProofNumber;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "allocated_room_id")
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private Room allocatedRoom;

    private LocalDate checkInDate;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;
}
