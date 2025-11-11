// API Base URL
const API_BASE_URL = 'http://localhost:8080/api';

let selectedDoctor = null;
let selectedSlot = null;
let allDoctors = [];

// Initialize - Load doctors on page load
document.addEventListener('DOMContentLoaded', () => {
    searchDoctors();
});

// Search doctors by specialization
async function searchDoctors() {
    try {
        clearError();
        const specialization = document.getElementById('specialization').value;
        const url = specialization
            ? `${API_BASE_URL}/getDoctors?specialization=${specialization}`
            : `${API_BASE_URL}/getDoctors`;

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch doctors');

        const data = await response.json();
        allDoctors = data.data;
        displayDoctors(allDoctors);
    } catch (error) {
        showError('Error loading doctors: ' + error.message);
    }
}

// Display doctors in grid
function displayDoctors(doctors) {
    const doctorsList = document.getElementById('doctorsList');

    if (doctors.length === 0) {
        doctorsList.innerHTML = '<div class="empty-state"><p>No doctors found</p></div>';
        return;
    }

    doctorsList.innerHTML = doctors.map((doctor, index) => `
        <div class="doctor-card">
            <h3>👨‍⚕️ ${doctor.name}</h3>
            <p><strong>ID:</strong> ${doctor.id}</p>
            <span class="specialization">${doctor.specialization.toUpperCase()}</span>
            <p class="mode"><strong>Mode:</strong> ${doctor.mode.join(', ')}</p>
            <div class="slots">
                <span class="slots-label">📅 Available Slots:</span>
                ${doctor.availableSlots.map(slot => `
                    <div class="slot-item">${formatDateTime(slot)}</div>
                `).join('')}
            </div>
            <button class="select-btn" data-doctor-index="${index}">
                Select Doctor
            </button>
        </div>
    `).join('');

    // Add event listeners to select buttons
    document.querySelectorAll('.select-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = e.target.getAttribute('data-doctor-index');
            const doctor = doctors[index];
            selectDoctor(doctor.id, doctor.name, doctor.availableSlots);
        });
    });
}

// Select a doctor and show booking form
function selectDoctor(doctorId, doctorName, slots) {
    selectedDoctor = { id: doctorId, name: doctorName, slots };
    selectedSlot = null;

    // Hide doctors list, show booking form
    document.querySelector('.doctors-section').style.display = 'none';
    document.getElementById('bookingSection').style.display = 'block';
    document.getElementById('confirmationSection').style.display = 'none';

    // Update doctor dropdown
    document.getElementById('doctorSelect').value = doctorId;
    document.getElementById('doctorSelect').innerHTML = `
        <option value="${doctorId}">${doctorName} (${doctorId})</option>
    `;

    // Update slot dropdown
    const slotSelect = document.getElementById('slotSelect');
    slotSelect.innerHTML = '<option value="">Select a time slot</option>' +
        slots.map(slot => `<option value="${slot}">${formatDateTime(slot)}</option>`).join('');

    // Set focus to patient ID
    document.getElementById('patientId').focus();
}

// Update selected slot
document.addEventListener('DOMContentLoaded', () => {
    const slotSelect = document.getElementById('slotSelect');
    if (slotSelect) {
        slotSelect.addEventListener('change', (e) => {
            selectedSlot = e.target.value;
        });
    }
});

// Also add listener when page loads to ensure slot selection works
window.addEventListener('load', () => {
    const slotSelect = document.getElementById('slotSelect');
    if (slotSelect) {
        slotSelect.addEventListener('change', (e) => {
            selectedSlot = e.target.value;
        });
    }
});

// Book appointment
async function bookAppointment() {
    try {
        clearError();

        const patientId = document.getElementById('patientId').value.trim();

        // Validation
        if (!patientId) {
            showError('Please enter Patient ID');
            return;
        }
        if (!selectedDoctor) {
            showError('Please select a doctor');
            return;
        }
        if (!selectedSlot) {
            showError('Please select a time slot');
            return;
        }

        // Send booking request
        const response = await fetch(`${API_BASE_URL}/bookAppointment`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                patientId,
                doctorId: selectedDoctor.id,
                slot: selectedSlot
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || 'Booking failed');
        }

        // Show confirmation
        showConfirmation(result.data);
    } catch (error) {
        showError('Booking Error: ' + error.message);
    }
}

// Show confirmation
function showConfirmation(booking) {
    document.getElementById('appointmentId').textContent = booking.id;
    document.getElementById('confirmDoctor').textContent = `${selectedDoctor.name} (${booking.doctorId})`;
    document.getElementById('confirmPatient').textContent = booking.patientId;
    document.getElementById('confirmSlot').textContent = formatDateTime(booking.slot);
    document.getElementById('confirmStatus').textContent = booking.status;

    document.getElementById('bookingSection').style.display = 'none';
    document.getElementById('confirmationSection').style.display = 'block';
}

// Cancel booking
function cancelBooking() {
    resetUI();
}

// Reset UI
function resetUI() {
    selectedDoctor = null;
    selectedSlot = null;

    document.getElementById('patientId').value = '';
    document.getElementById('slotSelect').value = '';
    document.getElementById('specialization').value = '';
    clearError();

    document.querySelector('.doctors-section').style.display = 'block';
    document.getElementById('bookingSection').style.display = 'none';
    document.getElementById('confirmationSection').style.display = 'none';

    searchDoctors();
}

// Format date time
function formatDateTime(isoString) {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
}

// Show error
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Clear error
function clearError() {
    document.getElementById('errorMessage').style.display = 'none';
}
