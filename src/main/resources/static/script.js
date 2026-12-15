
// BEAUTY SERVICES
const services = [
    {
        name: "Facial",
        description: "Refresh and nourish your skin with a relaxing facial.",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=85"
    },
    {
        name: "Threading",
        description: "Enjoy beautifully shaped and defined eyebrows.",
        image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=85"
    },
    {
        name: "Hair Cut",
        description: "Find a fresh look that matches your personality.",
        image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=85"
    },
    {
        name: "Clean-up",
        description: "Give your skin a fresh and clean appearance.",
        image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=85"
    },
    {
        name: "De-tan",
        description: "Refresh your skin with our de-tan care.",
        image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=85"
    },
    {
        name: "Waxing",
        description: "Enjoy smooth skin with professional waxing care.",
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=85"
    },
    {
        name: "Manicure",
        description: "Pamper your hands and give your nails a lovely look.",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=85"
    },
    {
        name: "Pedicure",
        description: "Relax and refresh with a soothing foot treatment.",
        image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=85"
    },
    {
        name: "Hair Spa",
        description: "Give your hair the care and nourishment it deserves.",
        image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&q=85"
    },
    {
        name: "Party Makeup",
        description: "Get ready for your special moments and celebrations.",
        image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=85"
    }
];


// ELEMENTS
const serviceGrid = document.getElementById("serviceGrid");
const serviceSelect = document.getElementById("serviceSelect");


// DISPLAY SERVICE CARDS AND DROPDOWN OPTIONS
services.forEach((service, index) => {

    const card = document.createElement("article");
    card.className = "service-card reveal";

    card.innerHTML = `
        <div class="service-image">
            <img
                src="${service.image}"
                alt="${service.name} beauty service"
                loading="lazy">

            <span class="service-number">
                SERVICE ${String(index + 1).padStart(2, "0")}
            </span>
        </div>

        <div class="service-info">
            <h3>${service.name}</h3>
            <p>${service.description}</p>

            <a href="#booking" class="service-book"
               data-service="${service.name}">
                BOOK THIS SERVICE <span>→</span>
            </a>
        </div>
    `;

    serviceGrid.appendChild(card);

    const option = document.createElement("option");
    option.value = service.name;
    option.textContent = service.name;

    serviceSelect.appendChild(option);
});


// CLICK SERVICE CARD BOOK BUTTON
document.querySelectorAll(".service-book").forEach(link => {

    link.addEventListener("click", function () {

        serviceSelect.value = this.dataset.service;

    });

});


// MINIMUM APPOINTMENT DATE
const dateInput = document.getElementById("appointmentDate");

function getLocalDate() {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    return localToday;
}

const localToday = getLocalDate();

dateInput.min = localToday;


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// SCROLL REVEAL ANIMATION
function initialiseScrollAnimations() {

    const revealElements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

}

initialiseScrollAnimations();


// APPOINTMENT BOOKING
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const bookingData = {

        customerName: document.getElementById("customerName").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        serviceName: serviceSelect.value,

        appointmentDate: dateInput.value,

        appointmentTime: document.getElementById("appointmentTime").value,

        message: document.getElementById("message").value.trim()

    };

    if (!/^[0-9]{10}$/.test(bookingData.phone)) {

        formMessage.textContent = "Please enter a valid 10-digit phone number.";
        formMessage.style.color = "red";

        return;

    }

    formMessage.textContent = "Submitting your appointment...";
    formMessage.style.color = "#c94f79";

    const submitButton = bookingForm.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "Please wait...";

    try {

        const response = await fetch("/api/appointments/book", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(bookingData)

        });

        const result = await response.json();

        if (!response.ok) {

            throw new Error(
                result.message || "Booking failed. Please try again."
            );

        }

        formMessage.textContent =
            "Your appointment has been booked successfully! Thank you.";

        formMessage.style.color = "green";

        bookingForm.reset();

        dateInput.min = getLocalDate();

    } catch (error) {

        formMessage.textContent =
            error.message || "Something went wrong. Please try again.";

        formMessage.style.color = "red";

    } finally {

        submitButton.disabled = false;
        submitButton.innerHTML = 'Confirm Appointment <span>→</span>';

    }

});
