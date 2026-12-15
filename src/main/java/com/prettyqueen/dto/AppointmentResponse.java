
package com.prettyqueen.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class AppointmentResponse {

    private Long appointmentId;
    private String customerName;
    private String email;
    private String phone;
    private String serviceName;
    private LocalDate appointmentDate;
    private LocalTime appointmentTime;
    private String message;
    private String status;

    public AppointmentResponse(
            Long appointmentId,
            String customerName,
            String email,
            String phone,
            String serviceName,
            LocalDate appointmentDate,
            LocalTime appointmentTime,
            String message,
            String status) {

        this.appointmentId = appointmentId;
        this.customerName = customerName;
        this.email = email;
        this.phone = phone;
        this.serviceName = serviceName;
        this.appointmentDate = appointmentDate;
        this.appointmentTime = appointmentTime;
        this.message = message;
        this.status = status;
    }

    public Long getAppointmentId() {
        return appointmentId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getServiceName() {
        return serviceName;
    }

    public LocalDate getAppointmentDate() {
        return appointmentDate;
    }

    public LocalTime getAppointmentTime() {
        return appointmentTime;
    }

    public String getMessage() {
        return message;
    }

    public String getStatus() {
        return status;
    }
}
