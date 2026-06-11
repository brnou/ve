// ==========================================
// ORDER PAGE LOGIC
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  const serviceSelect = document.getElementById('serviceSelect');
  const customGroup = document.getElementById('customServiceGroup');
  const customTextarea = document.getElementById('customService');

  const firstNameInput = document.getElementById('firstName');
  const lastNameInput = document.getElementById('lastName');
  const emailInput = document.getElementById('clientEmail');
  const deploySelect = document.getElementById('deployType');
  const ccField = document.getElementById('ccField');

  const summaryName = document.getElementById('summaryName');
  const summaryEmail = document.getElementById('summaryEmail');
  const summaryService = document.getElementById('summaryService');
  const summaryDeploy = document.getElementById('summaryDeploy');

  // ==========================================
  // PRE-SELECT SERVICE FROM URL
  // ==========================================
  const urlParams = new URLSearchParams(window.location.search);
  const preSelectedService = urlParams.get('service');
  
  if (preSelectedService) {
    const options = serviceSelect.querySelectorAll('option');
    let matched = false;
    options.forEach(opt => {
      if (opt.value.toLowerCase().includes(preSelectedService.toLowerCase())) {
        opt.selected = true;
        matched = true;
      }
    });
    // Trigger change event to update summary
    if (matched) {
      serviceSelect.dispatchEvent(new Event('change'));
    }
  }

  // ==========================================
  // SHOW/HIDE CUSTOM SERVICE FIELD
  // ==========================================
  serviceSelect.addEventListener('change', () => {
    if (serviceSelect.value === 'Service Personnalisé') {
      customGroup.style.display = 'block';
      customTextarea.required = true;
      // Smooth reveal
      customGroup.style.opacity = '0';
      customGroup.style.transform = 'translateY(-10px)';
      requestAnimationFrame(() => {
        customGroup.style.transition = 'all 0.4s ease';
        customGroup.style.opacity = '1';
        customGroup.style.transform = 'translateY(0)';
      });
    } else {
      customGroup.style.display = 'none';
      customTextarea.required = false;
      customTextarea.value = '';
    }
    updateSummary();
  });

  // ==========================================
  // LIVE SUMMARY UPDATE
  // ==========================================
  function updateSummary() {
    const fullName = `${firstNameInput.value || '—'} ${lastNameInput.value || '—'}`;
    summaryName.textContent = fullName.trim() === '— —' ? '—' : fullName;
    summaryEmail.textContent = emailInput.value || '—';
    summaryService.textContent = serviceSelect.value || '—';
    summaryDeploy.textContent = deploySelect.options[deploySelect.selectedIndex].text || '—';
  }

  // Attach listeners for live updates
  [firstNameInput, lastNameInput, emailInput].forEach(el => {
    el.addEventListener('input', updateSummary);
  });
  [serviceSelect, deploySelect].forEach(el => {
    el.addEventListener('change', updateSummary);
  });

  // ==========================================
  // CC CLIENT EMAIL (Copy to client)
  // ==========================================
  emailInput.addEventListener('input', () => {
    ccField.value = emailInput.value;
  });

  // ==========================================
  // SET REDIRECT AFTER SUBMIT
  // ==========================================
  const nextField = document.querySelector('input[name="_next"]');
  if (nextField) {
    // Redirect back to the order page with a success flag
    nextField.value = window.location.origin + window.location.pathname + '?success=true';
  }

  // ==========================================
  // SUCCESS STATE
  // ==========================================
  if (urlParams.get('success') === 'true') {
    showSuccessOverlay();
  }

  function showSuccessOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
      <div class="success-card">
        <span class="success-icon">✅</span>
        <h2>Demande Envoyée !</h2>
        <p>Votre fiche technique a été envoyée avec succès à votre email et à notre équipe. Nous vous contacterons dans les <strong>24 heures</strong>.</p>
        <a href="index.html" class="btn hover-target" style="display:inline-block; text-decoration:none;">← Retour au site</a>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 400);
      }
    });
  }

  // ==========================================
  // FORM SUBMIT ANIMATION
  // ==========================================
  const form = document.getElementById('orderForm');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', () => {
    submitBtn.innerHTML = '⏳ Envoi en cours...';
    submitBtn.style.opacity = '0.6';
    submitBtn.style.pointerEvents = 'none';
  });

  // Trigger initial summary update
  updateSummary();
});
