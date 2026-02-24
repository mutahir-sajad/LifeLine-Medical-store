document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const menuLinks = document.querySelectorAll('.mobile-menu a');

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        const spans = menuToggle.querySelectorAll('span');
        if (mobileMenu.classList.contains('open')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Form Submission Handling
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('patientName').value;
            const age = document.getElementById('patientAge').value;
            const phone = document.getElementById('patientPhone').value;
            const date = document.getElementById('appointmentDate').value || 'Not specified';

            // Validate required fields
            if (!name || !age || !phone) {
                formMessage.textContent = 'Please fill out all required fields.';
                formMessage.className = 'form-message error';
                formMessage.classList.remove('hidden');
                return;
            }
            // Form values
            const appointmentData = {
                id: Date.now(),
                name,
                age,
                phone,
                date,
                timestamp: new Date().toLocaleString()
            };

            // Save to LocalStorage
            let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
            appointments.push(appointmentData);
            localStorage.setItem('appointments', JSON.stringify(appointments));

            // Simulate form processing & email sending via mailto wrapper
            const clinicEmail = "mutahirwani.dev@gmail.com";
            const subject = encodeURIComponent(`New Appointment Request: ${name}`);
            const body = encodeURIComponent(`Patient Details:\nName: ${name}\nAge: ${age}\nPhone: ${phone}\nPreferred Date: ${date}`);

            // trigger mailto link to open user's email client
            window.location.href = `mailto:${clinicEmail}?subject=${subject}&body=${body}`;

            // Show success confirmation on the page
            bookingForm.reset();
            formMessage.textContent = `Thank you, ${name}! Your request has been recorded successfully.`;
            formMessage.className = 'form-message success';
            formMessage.classList.remove('hidden');

            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
        });
    }

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .slide-up');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            navbar.style.height = '70px';
        } else {
            navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
            navbar.style.height = '80px';
        }
    });
});
