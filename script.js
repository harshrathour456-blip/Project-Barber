const WHATSAPP_NUMBER = '919805088144';

document.addEventListener('DOMContentLoaded', function () {

  const statusBadge = document.getElementById('statusBadge');
  const statusText = document.getElementById('statusText');

  function updateShopStatus() {
    if (!statusBadge || !statusText) return;

    const now = new Date();
    const day = now.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentMinutes = hour * 60 + minute;

    let isOpen = false;
    let message = 'Closed today · Opens Mon 9:00 AM';

    if (day >= 1 && day <= 5) {
      // Mon–Fri: 9:00 AM (540) to 8:00 PM (1200)
      if (currentMinutes >= 540 && currentMinutes < 1200) {
        isOpen = true;
        message = 'Open now · Closes at 8:00 PM';
      } else if (currentMinutes < 540) {
        message = 'Closed · Opens today at 9:00 AM';
      } else {
        message = day === 5 ? 'Closed · Opens Sat at 9:00 AM' : 'Closed · Opens tomorrow at 9:00 AM';
      }
    } else if (day === 6) {
      // Sat: 9:00 AM (540) to 9:00 PM (1260)
      if (currentMinutes >= 540 && currentMinutes < 1260) {
        isOpen = true;
        message = 'Open now · Closes at 9:00 PM';
      } else if (currentMinutes < 540) {
        message = 'Closed · Opens today at 9:00 AM';
      } else {
        message = 'Closed · Opens Mon at 9:00 AM';
      }
    }

    statusBadge.classList.toggle('is-open', isOpen);
    statusBadge.classList.toggle('is-closed', !isOpen);
    statusText.textContent = message;
  }

  updateShopStatus();
  setInterval(updateShopStatus, 60000);

 
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    mainNav.querySelectorAll('a, button').forEach(function (item) {
      item.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }


  const menuLists = document.querySelectorAll('.menu-list');

  if ('IntersectionObserver' in window && menuLists.length > 0) {
    const menuObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    menuLists.forEach(function (list) {
      menuObserver.observe(list);
    });
  } else {
    menuLists.forEach(function (list) {
      list.classList.add('is-visible');
    });
  }

 
  const fabWhatsapp = document.getElementById('fabWhatsapp');

  function handleFabScroll() {
    if (!fabWhatsapp) return;
    if (window.scrollY > 320) {
      fabWhatsapp.classList.add('is-visible');
    } else {
      fabWhatsapp.classList.remove('is-visible');
    }
  }

  window.addEventListener('scroll', handleFabScroll, { passive: true });
  handleFabScroll();


  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const openModalButtons = document.querySelectorAll('.js-open-modal');

  const formPanel = document.getElementById('formPanel');
  const confirmPanel = document.getElementById('confirmPanel');
  const appointmentForm = document.getElementById('appointmentForm');

  const clientNameInput = document.getElementById('clientName');
  const clientContactInput = document.getElementById('clientContact');
  const haircutTypeSelect = document.getElementById('haircutType');

  const contactError = document.getElementById('contactError');
  const formError = document.getElementById('formError');

  const confirmName = document.getElementById('confirmName');
  const confirmContact = document.getElementById('confirmContact');
  const confirmHaircut = document.getElementById('confirmHaircut');

  const editDetailsBtn = document.getElementById('editDetailsBtn');
  const confirmSendBtn = document.getElementById('confirmSendBtn');

  let lastFocusedElement = null;

  function openModal() {
    if (!modalOverlay) return;
    lastFocusedElement = document.activeElement;
    showFormStep();
    modalOverlay.hidden = false;
    requestAnimationFrame(function () {
      modalOverlay.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
    if (clientNameInput) clientNameInput.focus();
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function () {
      modalOverlay.hidden = true;
      if (lastFocusedElement) lastFocusedElement.focus();
    }, 250);
  }

  function showFormStep() {
    if (formPanel) formPanel.hidden = false;
    if (confirmPanel) confirmPanel.hidden = true;
  }

  function showConfirmStep() {
    if (formPanel) formPanel.hidden = true;
    if (confirmPanel) confirmPanel.hidden = false;
  }

  openModalButtons.forEach(function (btn) {
    btn.addEventListener('click', openModal);
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (event) {
      if (event.target === modalOverlay) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modalOverlay && !modalOverlay.hidden) {
      closeModal();
    }
  });

  if (clientContactInput) {
    clientContactInput.addEventListener('input', function () {
      const hasNonDigits = /\D/.test(clientContactInput.value);
      if (hasNonDigits) {
        clientContactInput.value = clientContactInput.value.replace(/\D/g, '');
        if (contactError) contactError.hidden = false;
        clientContactInput.classList.add('is-invalid');
      } else {
        if (contactError) contactError.hidden = true;
        clientContactInput.classList.remove('is-invalid');
      }
    });
  }

 
  [clientNameInput, haircutTypeSelect].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', function () {
      el.classList.remove('is-invalid');
      if (formError) formError.hidden = true;
    });
  });

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nameVal = clientNameInput ? clientNameInput.value.trim() : '';
      const contactVal = clientContactInput ? clientContactInput.value.trim() : '';
      const haircutVal = haircutTypeSelect ? haircutTypeSelect.value : '';

      let isValid = true;

      if (!nameVal) {
        clientNameInput.classList.add('is-invalid');
        isValid = false;
      }

      if (!/^\d{10}$/.test(contactVal)) {
        clientContactInput.classList.add('is-invalid');
        if (contactError) {
          contactError.textContent = 'Please enter a valid 10-digit mobile number.';
          contactError.hidden = false;
        }
        isValid = false;
      } else if (contactError) {
        contactError.hidden = true;
      }

      if (!haircutVal) {
        haircutTypeSelect.classList.add('is-invalid');
        isValid = false;
      }

      if (!isValid) {
        if (formError) formError.hidden = false;
        return;
      }

      if (formError) formError.hidden = true;

      if (confirmName) confirmName.textContent = nameVal;
      if (confirmContact) confirmContact.textContent = contactVal;
      if (confirmHaircut) confirmHaircut.textContent = haircutVal;

      showConfirmStep();
    });
  }

 
  if (editDetailsBtn) {
    editDetailsBtn.addEventListener('click', showFormStep);
  }

 
  if (confirmSendBtn) {
    confirmSendBtn.addEventListener('click', function () {
      const nameVal = clientNameInput ? clientNameInput.value.trim() : '';
      const contactVal = clientContactInput ? clientContactInput.value.trim() : '';
      const haircutVal = haircutTypeSelect ? haircutTypeSelect.value : '';

      const message =
        `Hi Steel & Strop! I'd like to book an appointment.\n\n` +
        `*Name:* ${nameVal}\n` +
        `*Contact:* ${contactVal}\n` +
        `*Service:* ${haircutVal}`;

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      appointmentForm.reset();
      closeModal();
    });
  }
});