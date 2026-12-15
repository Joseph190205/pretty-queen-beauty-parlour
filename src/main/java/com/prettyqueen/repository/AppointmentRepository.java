
package com.prettyqueen.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.prettyqueen.entity.Appointment;

public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {
}
