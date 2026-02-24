# Lifeline Medical Store & Clinic

A modern, responsive, and lightweight frontend web application for a medical clinic and pharmacy. It features a clean aesthetic, CSS animations, and a secure client-side Admin Portal for managing patient appointments.

## Features

*   **Modern Patient Interface:** Beautiful hero section, service highlights, and a trust-building "About Us" section with a clean medical color palette.
*   **Fully Responsive:** Designed mobile-first using CSS Grid and Flexbox for perfect rendering on any device.
*   **Animated UI:** Smooth scroll-triggered `IntersectionObserver` animations (`fade-in`, `slide-up`).
*   **Appointment Booking:** Easy-to-use patient appointment form that automatically prepares an email draft and stores data offline.
*   **Offline Admin Dashboard:** A hidden, password-protected portal (`admin.html`) driven entirely by the browser's `localStorage` (no backend required!).
*   **Dark Mode Admin Theme:** The admin area features a distinct, sleek dark-mode aesthetic for a professional backend feel.

## Getting Started

This project is completely client-side. There are no build tools, no `npm install`, and no databases to configure.

### Prerequisites
*   A modern web browser (Chrome, Firefox, Safari, Edge).

### Installation & Usage
1.  Clone this repository or download the source files.
2.  Open **`index.html`** in your web browser to view the patient-facing website.
3.  Fill out the **"Book an Appointment"** form to test the booking workflow.
4.  Navigate to the footer and click the **Admin Portal** link (or open `admin.html` directly).
5.  Log in using the default admin credentials:
    *   **Username:** `lifelineadmin`
    *   **Password:** `Admin@321`
6.  View your submitted appointments and click **"Mark Completed"** to clear them from local storage.

## Project Structure

```text
/
├── index.html     # Main landing page for patients
├── style.css      # Shared styles and main application CSS
├── script.js      # Main logic for animations, mobile menu, and form submission
├── admin.html     # Secure portal for dashboard viewing
└── admin.js       # Authentication logic and localStorage data mapping
```

## Technologies Used
*   **HTML5:** Semantic architecture.
*   **CSS3:** Variables, Grid/Flexbox, Keyframe Animations, Glassmorphism design elements.
*   **Vanilla JavaScript (ES6+):** DOM manipulation, IntersectionObserver, Local Storage, Session Storage.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License
&copy; 2026 Lifeline Medical Store. All rights reserved.
