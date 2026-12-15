
package com.prettyqueen.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.prettyqueen.dto.AppointmentResponse;
import com.prettyqueen.entity.Appointment;
import com.prettyqueen.entity.Customer;
import com.prettyqueen.repository.AppointmentRepository;
import com.prettyqueen.repository.CustomerRepository;

@Service
public class AppointmentService {

    private final CustomerRepository customerRepository;
    private final AppointmentRepository appointmentRepository;

    public AppointmentService(
            CustomerRepository customerRepository,
            AppointmentRepository appointmentRepository) {

        this.customerRepository = customerRepository;
        this.appointmentRepository = appointmentRepository;
    }

    // Book Appointment
    @Transactional
    public Appointment bookAppointment(
            String customerName,
            String email,
            String phone,
            String serviceName,
            LocalDate appointmentDate,
            LocalTime appointmentTime,
            String message) {

        Customer customer = new Customer();

        customer.setCustomerName(customerName);
        customer.setEmail(email);
        customer.setPhone(phone);

        Customer savedCustomer = customerRepository.save(customer);

        Appointment appointment = new Appointment();

        appointment.setCustomer(savedCustomer);
        appointment.setServiceName(serviceName);
        appointment.setAppointmentDate(appointmentDate);
        appointment.setAppointmentTime(appointmentTime);
        appointment.setMessage(message);
        appointment.setStatus("PENDING");

        return appointmentRepository.save(appointment);
    }

    // Get All Appointments
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getAllAppointments() {

        List<Appointment> appointments =
                appointmentRepository.findAll(
                        Sort.by(Sort.Direction.DESC, "appointmentId")
                );

        return appointments.stream()
                .map(appointment -> new AppointmentResponse(
                        appointment.getAppointmentId(),
                        appointment.getCustomer().getCustomerName(),
                        appointment.getCustomer().getEmail(),
                        appointment.getCustomer().getPhone(),
                        appointment.getServiceName(),
                        appointment.getAppointmentDate(),
                        appointment.getAppointmentTime(),
                        appointment.getMessage(),
                        appointment.getStatus()
                ))
                .toList();
    }

    // Update Appointment Status
    @Transactional
    public AppointmentResponse updateAppointmentStatus(
            Long id,
            String status) {

        if (status == null ||
                (!status.equals("CONFIRMED") &&
                 !status.equals("CANCELLED"))) {

            throw new IllegalArgumentException(
                    "Invalid appointment status."
            );
        }

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Appointment not found."
                        )
                );

        appointment.setStatus(status);

        Appointment saved =
                appointmentRepository.save(appointment);

        Customer customer = saved.getCustomer();

        return new AppointmentResponse(
                saved.getAppointmentId(),
                customer.getCustomerName(),
                customer.getEmail(),
                customer.getPhone(),
                saved.getServiceName(),
                saved.getAppointmentDate(),
                saved.getAppointmentTime(),
                saved.getMessage(),
                saved.getStatus()
        );
    }

@Transactional
public void deleteAppointment(Long id) {

    Appointment appointment = appointmentRepository.findById(id)
            .orElseThrow(() ->
                    new IllegalArgumentException(
                            "Appointment not found."
                    )
            );

    appointmentRepository.delete(appointment);
}

}
