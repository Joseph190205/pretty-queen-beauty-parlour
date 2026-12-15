
package com.prettyqueen.controller;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.prettyqueen.dto.AppointmentResponse;
import com.prettyqueen.entity.Appointment;
import com.prettyqueen.service.AppointmentService;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(
            AppointmentService appointmentService) {

        this.appointmentService = appointmentService;
    }

    // Book Appointment API
    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(
            @RequestBody Map<String, String> request) {

        try {

            Appointment appointment =
                    appointmentService.bookAppointment(
                            request.get("customerName"),
                            request.get("email"),
                            request.get("phone"),
                            request.get("serviceName"),
                            LocalDate.parse(
                                    request.get("appointmentDate")
                            ),
                            LocalTime.parse(
                                    request.get("appointmentTime")
                            ),
                            request.get("message")
                    );

            return ResponseEntity.ok(
                    Map.of(
                            "message",
                            "Appointment booked successfully!",
                            "appointmentId",
                            appointment.getAppointmentId(),
                            "status",
                            appointment.getStatus()
                    )
            );

        } catch (Exception e) {

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message",
                            "Unable to book appointment. Please check your details."
                    )
            );
        }
    }

    // Get All Appointments API
    @GetMapping
    public ResponseEntity<List<AppointmentResponse>>
            getAllAppointments() {

        return ResponseEntity.ok(
                appointmentService.getAllAppointments()
        );
    }

    // Update Appointment Status API
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateAppointmentStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        try {

            AppointmentResponse updated =
                    appointmentService.updateAppointmentStatus(
                            id,
                            request.get("status")
                    );

            return ResponseEntity.ok(updated);

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", e.getMessage())
            );
        }
    }

@DeleteMapping("/{id}")
public ResponseEntity<?> deleteAppointment(@PathVariable Long id) {

    try {

        appointmentService.deleteAppointment(id);

        return ResponseEntity.ok(
                Map.of("message", "Appointment deleted successfully!")
        );

    } catch (IllegalArgumentException e) {

        return ResponseEntity.status(404).body(
                Map.of("message", e.getMessage())
        );
    }
}

}
