
document.addEventListener("DOMContentLoaded", function () {

    const appointmentTable = document.getElementById("appointmentTable");
    const adminMessage = document.getElementById("adminMessage");

    const totalCount = document.getElementById("totalCount");
    const pendingCount = document.getElementById("pendingCount");
    const confirmedCount = document.getElementById("confirmedCount");
    const cancelledCount = document.getElementById("cancelledCount");

    const refreshBtn = document.getElementById("refreshBtn");
    const logoutBtn = document.getElementById("logoutBtn");


    // Display message
    function showMessage(message, color = "green") {
        if (adminMessage) {
            adminMessage.textContent = message;
            adminMessage.style.color = color;
        }
    }


    // Load all appointments
    async function loadAppointments() {

        try {

            showMessage("Loading appointments...", "#555");

            const response = await fetch("/api/appointments");

            if (response.status === 401 || response.status === 403) {
                window.location.href = "/admin-login.html";
                return;
            }

            if (!response.ok) {
                throw new Error("Unable to load appointments.");
            }

            const appointments = await response.json();

            displayAppointments(appointments);
            updateDashboardCounts(appointments);

            showMessage("Appointments loaded successfully!", "green");

        } catch (error) {

            console.error(error);
            showMessage("Failed to load appointments.", "red");

        }
    }


    // Display appointments in table
    function displayAppointments(appointments) {

        if (!appointmentTable) return;

        appointmentTable.innerHTML = "";

        if (appointments.length === 0) {

            appointmentTable.innerHTML = `
                <tr>
                    <td colspan="9" style="text-align:center;">
                        No appointments found.
                    </td>
                </tr>
            `;

            return;
        }

        appointments.forEach(function (appointment) {

            const row = document.createElement("tr");

            const appointmentDate = appointment.appointmentDate || "-";
            const appointmentTime = appointment.appointmentTime || "-";

            row.innerHTML = `
                <td>${appointment.appointmentId}</td>
                <td>${escapeHTML(appointment.customerName)}</td>
                <td>${escapeHTML(appointment.phone)}</td>
                <td>${escapeHTML(appointment.email)}</td>
                <td>${escapeHTML(appointment.serviceName)}</td>
                <td>${escapeHTML(appointmentDate)}</td>
                <td>${escapeHTML(appointmentTime)}</td>
                <td>${escapeHTML(appointment.status)}</td>
                <td>
                    <button class="confirm-btn"
                        data-id="${appointment.appointmentId}">
                        Confirm
                    </button>

                    <button class="cancel-btn"
                        data-id="${appointment.appointmentId}">
                        Cancel
                    </button>

                    <button class="delete-btn"
                        data-id="${appointment.appointmentId}">
                        Delete
                    </button>
                </td>
            `;

            appointmentTable.appendChild(row);

        });

        // Add button events
        addActionEvents();

    }


    // Protect customer data from HTML injection
    function escapeHTML(value) {

        const element = document.createElement("div");

        element.textContent = value == null ? "-" : String(value);

        return element.innerHTML;

    }


    // Update dashboard counts
    function updateDashboardCounts(appointments) {

        const total = appointments.length;

        const pending = appointments.filter(
            a => a.status === "PENDING"
        ).length;

        const confirmed = appointments.filter(
            a => a.status === "CONFIRMED"
        ).length;

        const cancelled = appointments.filter(
            a => a.status === "CANCELLED"
        ).length;

        if (totalCount) totalCount.textContent = total;
        if (pendingCount) pendingCount.textContent = pending;
        if (confirmedCount) confirmedCount.textContent = confirmed;
        if (cancelledCount) cancelledCount.textContent = cancelled;

    }


    // Add confirm, cancel and delete events
    function addActionEvents() {

        document.querySelectorAll(".confirm-btn").forEach(button => {

            button.addEventListener("click", function () {

                const id = this.dataset.id;

                updateAppointmentStatus(id, "CONFIRMED");

            });

        });


        document.querySelectorAll(".cancel-btn").forEach(button => {

            button.addEventListener("click", function () {

                const id = this.dataset.id;

                updateAppointmentStatus(id, "CANCELLED");

            });

        });


        document.querySelectorAll(".delete-btn").forEach(button => {

            button.addEventListener("click", function () {

                const id = this.dataset.id;

                deleteAppointment(id);

            });

        });

    }


    // Update appointment status
    async function updateAppointmentStatus(id, status) {

        try {

            const response = await fetch(
                `/api/appointments/${id}/status`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        status: status
                    })
                }
            );

            if (response.status === 401 || response.status === 403) {
                window.location.href = "/admin-login.html";
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Status update failed.");
            }

            showMessage("Appointment status updated!", "green");

            loadAppointments();

        } catch (error) {

            console.error(error);
            showMessage(error.message, "red");

        }

    }


    // Delete appointment
    async function deleteAppointment(id) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this appointment?"
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(
                `/api/appointments/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (response.status === 401 || response.status === 403) {
                window.location.href = "/admin-login.html";
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Delete failed.");
            }

            showMessage("Appointment deleted successfully!", "green");

            loadAppointments();

        } catch (error) {

            console.error(error);
            showMessage(error.message, "red");

        }

    }


    // Refresh dashboard
    if (refreshBtn) {

        refreshBtn.addEventListener("click", function () {

            loadAppointments();

        });

    }


    // Real logout - destroy Spring Security session
    if (logoutBtn) {

        logoutBtn.addEventListener("click", async function () {

            const confirmLogout = confirm(
                "Are you sure you want to logout?"
            );

            if (!confirmLogout) return;

            try {

                const response = await fetch("/logout", {
                    method: "POST"
                });

                if (response.ok) {

                    window.location.replace("/admin-login.html");

                } else {

                    showMessage("Logout failed. Please try again.", "red");

                }

            } catch (error) {

                console.error(error);
                showMessage("Unable to logout.", "red");

            }

        });

    }


    // Load dashboard when page opens
    loadAppointments();

});
