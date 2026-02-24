document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const loginSection = document.getElementById('loginSection');
    const dashboardSection = document.getElementById('dashboardSection');
    const loginForm = document.getElementById('adminLoginForm');
    const authError = document.getElementById('authError');
    const userActions = document.getElementById('userActions');
    const logoutBtn = document.getElementById('logoutBtn');
    const appointmentsList = document.getElementById('appointmentsList');
    const refreshBtn = document.getElementById('refreshBtn');

    // Credentials (Hardcoded as requested)
    const ADMIN_USER = "lifelineadmin";
    const ADMIN_PASS = "Admin@321";

    // Check auth state on load
    if (sessionStorage.getItem('isAdminLoggedIn') === 'true') {
        showDashboard();
    }

    // Login Form Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;

        if (user === ADMIN_USER && pass === ADMIN_PASS) {
            sessionStorage.setItem('isAdminLoggedIn', 'true');
            authError.style.display = 'none';
            loginForm.reset();
            showDashboard();
        } else {
            authError.style.display = 'block';
        }
    });

    // Logout
    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('isAdminLoggedIn');
        loginSection.style.display = 'flex';
        dashboardSection.style.display = 'none';
        userActions.style.display = 'none';
    });

    // Refresh Data
    refreshBtn.addEventListener('click', loadAppointments);

    // Core Logic Functions
    function showDashboard() {
        loginSection.style.display = 'none';
        dashboardSection.style.display = 'block';
        userActions.style.display = 'block';
        loadAppointments();
    }

    function loadAppointments() {
        appointmentsList.innerHTML = '';
        const appointments = JSON.parse(localStorage.getItem('appointments')) || [];

        if (appointments.length === 0) {
            appointmentsList.innerHTML = `
                <div class="empty-state">
                    <h3>No Appointments</h3>
                    <p>There are currently no active appointments booked.</p>
                </div>
            `;
            return;
        }

        // Sort by timestamp (newest first)
        appointments.sort((a, b) => b.id - a.id);

        appointments.forEach(appt => {
            const card = document.createElement('div');
            card.className = 'appointment-card slide-up visible'; // visible immediately

            card.innerHTML = `
                <div class="appointment-details">
                    <div class="detail-group">
                        <span class="detail-label">Patient</span>
                        <span class="detail-value detail-name">${appt.name}</span>
                        <span class="detail-label" style="text-transform:none;">Age: ${appt.age}</span>
                    </div>
                    <div class="detail-group">
                        <span class="detail-label">Contact</span>
                        <span class="detail-value">${appt.phone}</span>
                    </div>
                    <div class="detail-group">
                        <span class="detail-label">Preferred Date</span>
                        <span class="detail-value">${appt.date !== 'Not specified' ? appt.date : 'ASAP'}</span>
                    </div>
                    <div class="detail-group">
                        <span class="detail-label">Booked On</span>
                        <span class="detail-value" style="font-size: 0.875rem;">${appt.timestamp}</span>
                    </div>
                </div>
                <div class="appointment-actions">
                    <button class="btn btn-outline compact mark-completed" data-id="${appt.id}">Mark Completed</button>
                </div>
            `;

            appointmentsList.appendChild(card);
        });

        // Add event listeners to delete buttons
        document.querySelectorAll('.mark-completed').forEach(btn => {
            btn.addEventListener('click', function () {
                const idToRemove = parseInt(this.getAttribute('data-id'));
                removeAppointment(idToRemove);
            });
        });
    }

    function removeAppointment(id) {
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments = appointments.filter(appt => appt.id !== id);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        // Refresh UI
        loadAppointments();
    }
});
