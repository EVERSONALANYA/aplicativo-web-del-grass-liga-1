
// Initialize Supabase (PLACEHOLDERS - User must replace these!)
const supabaseUrl = 'INSERT_SUPABASE_URL_HERE';
const supabaseKey = 'INSERT_SUPABASE_ANON_KEY_HERE';
const supabase = supabase.createClient(supabaseUrl, supabaseKey);

// DOM Elements
const fieldsGrid = document.getElementById('fields-grid');
const modal = document.getElementById('booking-modal');
const closeModal = document.querySelector('.close-modal');
const bookingForm = document.getElementById('booking-form');
const notification = document.getElementById('notification');
const selectedFieldLabel = document.getElementById('selected-field-name');
const timeSelect = document.getElementById('time');
const dateInput = document.getElementById('date');

let currentFieldId = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchAndRenderFields();
    setupTimeOptions();
    setMinDate();
});

// Fetch and Render Fields from Supabase
async function fetchAndRenderFields() {
    try {
        const { data: fields, error } = await supabase
            .from('fields')
            .select('*')
            .order('id', { ascending: true });

        if (error) throw error;

        renderFields(fields);
    } catch (error) {
        console.error('Error fetching fields:', error);
        fieldsGrid.innerHTML = '<p style="color:white; text-align:center;">Error cargando canchas. Por favor verifica la configuración.</p>';
    }
}

function renderFields(fields) {
    if (!fields || fields.length === 0) {
        fieldsGrid.innerHTML = '<p style="color:white; text-align:center;">No hay canchas disponibles.</p>';
        return;
    }

    fieldsGrid.innerHTML = fields.map(field => `
        <div class="field-card">
            <div class="card-image" style="background-image: url('${field.image}')"></div>
            <div class="card-content">
                <h3>${field.name}</h3>
                <div class="features">
                    ${field.features.map(f => `<span class="feature-tag">${f}</span>`).join('')}
                </div>
                <p>${field.type} • ${field.price}</p>
                <button class="btn-primary full-width" onclick="openBooking(${field.id}, '${field.name}')">Reservar</button>
            </div>
        </div>
    `).join('');
}

// Generate Time Options (16:00 to 23:00)
function setupTimeOptions() {
    const startHour = 16;
    const endHour = 23;
    let options = '<option value="">Selecciona una hora</option>';

    for (let i = startHour; i <= endHour; i++) {
        options += `<option value="${i}:00">${i}:00</option>`;
    }
    timeSelect.innerHTML = options;
}

// Set Min Date to today
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}

// Modal Logic
function openBooking(fieldId, fieldName) {
    currentFieldId = fieldId;
    selectedFieldLabel.textContent = `Reservando: ${fieldName}`;
    modal.classList.add('active');
}

window.openBooking = openBooking; // Make accessible globally

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Form Submission
bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const date = dateInput.value;
    const time = timeSelect.value;
    const name = document.getElementById('name').value;

    if (!currentFieldId) return;

    // UI Feedback
    const btn = bookingForm.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = 'Procesando...';
    btn.disabled = true;

    try {
        const { data, error } = await supabase
            .from('bookings')
            .insert([
                { field_id: currentFieldId, date: date, time: time, user_name: name }
            ]);

        if (error) throw error;

        // Success
        modal.classList.remove('active');
        bookingForm.reset();
        showNotification('Reserva Exitosa', 'success');

    } catch (error) {
        console.error('Error booking:', error);
        showNotification('Error al reservar. Intente nuevamente.', 'error');
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
    }
});

// Notification
function showNotification(msg, type) {
    notification.textContent = msg;
    notification.style.background = type === 'success' ? 'var(--primary-color)' : '#333';
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}
