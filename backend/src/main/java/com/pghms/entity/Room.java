package com.pghms.entity;

import com.pghms.entity.enums.RoomStatus;
import com.pghms.entity.enums.RoomType;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "rooms")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String roomNumber;

    @Column(nullable = false)
    private Integer floor;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private RoomType roomType;

    @Column(nullable = false)
    private Integer totalCapacity;

    @Column(nullable = false)
    @Builder.Default
    private Integer occupiedBeds = 0;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal monthlyRent;

    @Column(length = 300)
    private String amenities;

    @Column(length = 500)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private RoomStatus status = RoomStatus.AVAILABLE;

    @OneToMany(mappedBy = "allocatedRoom", fetch = FetchType.LAZY)
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    @Builder.Default
    private List<User> tenants = new ArrayList<>();

    /**
     * Keeps room status synchronized with current occupancy.
     */
    public void recalculateStatus() {
        this.status = (this.occupiedBeds >= this.totalCapacity)
                ? RoomStatus.FULL
                : RoomStatus.AVAILABLE;
    }
}
