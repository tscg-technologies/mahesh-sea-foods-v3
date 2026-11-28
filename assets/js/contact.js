/**
 * Mahesh Sea Foods - Contact Page Controller (contact.js)
 * Form validation, dynamic product selector, and direct WhatsApp enquiry generation.
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactPage();
});

function initContactPage() {
  const form = document.getElementById('enquiryForm');
  const alertBox = document.getElementById('formAlert');

  if (!form) return;

  // 2. Form Validation & Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullNameInput = document.getElementById('fullName');
    const phoneInput = document.getElementById('phoneNumber');
    const messageInput = document.getElementById('enquiryMessage');

    let isValid = true;

    // Validate Full Name
    if (!fullNameInput.value.trim() || fullNameInput.value.trim().length < 2) {
      setFieldInvalid(fullNameInput, 'Please provide your name.');
      isValid = false;
    } else {
      setFieldValid(fullNameInput);
    }

    // Validate Phone Number
    const cleanPhone = phoneInput.value.replace(/[^0-9+]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      setFieldInvalid(phoneInput, 'Please enter a valid 10-digit mobile or WhatsApp number.');
      isValid = false;
    } else {
      setFieldValid(phoneInput);
    }

    if (!isValid) return;

    // Build prefilled WhatsApp Enquiry Message
    const requirementText = messageInput.value.trim();
    const enquiryDetails = `Hello Mahesh Sea Foods, I have an enquiry.\n` +
      `Name: ${fullNameInput.value.trim()}\n` +
      `Phone: ${phoneInput.value.trim()}` +
      (requirementText ? `\nRequirement: ${requirementText}` : '');

    const waLink = getWhatsAppUrl(enquiryDetails);

    // Show customer-friendly success notice with direct WhatsApp opening
    if (alertBox) {
      alertBox.className = 'form-alert success';
      alertBox.innerHTML = `
        <strong>Thank you, ${escapeHtml(fullNameInput.value.trim())}!</strong>
        <p style="margin: 0.5rem 0 1rem 0; font-size: 0.95rem;">
          WhatsApp will open with your enquiry. Send the message to contact Mahesh Sea Foods:
        </p>
        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="display: inline-flex; align-items: center; gap: 0.5rem;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
          </svg>
          Send enquiry in WhatsApp
        </a>
      `;
      alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Auto-open WhatsApp in new tab for customer convenience
    window.open(waLink, '_blank', 'noopener,noreferrer');

    // Reset fields
    form.reset();
  });

  function setFieldInvalid(el, msg) {
    el.classList.add('is-invalid');
    let feedback = el.nextElementSibling;
    if (!feedback || !feedback.classList.contains('invalid-feedback')) {
      feedback = document.createElement('div');
      feedback.className = 'invalid-feedback';
      el.parentNode.insertBefore(feedback, el.nextSibling);
    }
    feedback.textContent = msg;
  }

  function setFieldValid(el) {
    el.classList.remove('is-invalid');
  }

  // Realtime clear on input
  form.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('is-invalid');
    });
  });
}
