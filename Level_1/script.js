(function () {
  const sidebar = document.getElementById('sidebar');
  const chevronBtn = document.getElementById('sidebarToggle');
  const globalToggle = document.getElementById('globalToggle');
  const backdrop = document.getElementById('backdrop');

  const mq = window.matchMedia('(max-width: 768px)');

  function isMobile() {
    return mq.matches;
  }

  function setAriaExpanded(btn, expanded) {
    if (!btn) return;
    btn.setAttribute('aria-expanded', String(expanded));
  }

  // Desktop: collapse/expand (width change)
  function toggleDesktop() {
    const collapsed = sidebar.getAttribute('data-collapsed') === 'true';
    sidebar.setAttribute('data-collapsed', String(!collapsed));
    setAriaExpanded(chevronBtn, collapsed); // expanded is inverse of collapsed
  }

  // Mobile: overlay open/close (translate)
  function toggleMobile(open) {
    const willOpen = typeof open === 'boolean' ? open : !document.body.classList.contains('sidebar-open');
    document.body.classList.toggle('sidebar-open', willOpen);
    document.body.style.overflow = willOpen ? 'hidden' : '';
    setAriaExpanded(globalToggle, willOpen);
    // Also reflect in chevron for consistency
    setAriaExpanded(chevronBtn, willOpen);
  }

  function handleToggleClick(e) {
    if (isMobile()) {
      // If clicking chevron while overlay is open, close it instead of collapsing width
      if (document.body.classList.contains('sidebar-open') && e.currentTarget === chevronBtn) {
        toggleMobile(false);
      } else {
        toggleMobile();
      }
    } else {
      toggleDesktop();
    }
  }

  // Initialize state
  function init() {
    // Default desktop expanded, mobile closed
    sidebar.setAttribute('data-collapsed', 'false');
    document.body.classList.toggle('sidebar-open', false);
    setAriaExpanded(globalToggle, false);
    setAriaExpanded(chevronBtn, true);
  }

  // When switching between breakpoints, normalize states
  mq.addEventListener?.('change', () => {
    if (isMobile()) {
      // Ensure desktop margin isn't applied and overlay is closed by default
      document.body.classList.remove('sidebar-open');
      setAriaExpanded(globalToggle, false);
    } else {
      // Ensure body is scrollable and desktop expanded unless user collapsed earlier
      document.body.style.overflow = '';
      // Keep current collapsed state; no change
    }
  });

  chevronBtn.addEventListener('click', handleToggleClick);
  globalToggle.addEventListener('click', handleToggleClick);
  backdrop.addEventListener('click', () => toggleMobile(false));
  document.addEventListener('keydown', (e) => {
    if (isMobile() && e.key === 'Escape' && document.body.classList.contains('sidebar-open')) {
      toggleMobile(false);
    }
  });

  init();

  // Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  const successMessage = document.getElementById('successMessage');

  if (contactForm) {
    const fields = {
      fullName: {
        element: document.getElementById('fullName'),
        error: document.getElementById('fullNameError'),
        validate: (value) => {
          if (!value.trim()) return 'Full name is required';
          if (value.trim().length < 2) return 'Full name must be at least 2 characters';
          return null;
        }
      },
      email: {
        element: document.getElementById('email'),
        error: document.getElementById('emailError'),
        validate: (value) => {
          if (!value.trim()) return 'Email address is required';
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) return 'Please enter a valid email address';
          return null;
        }
      },
      subject: {
        element: document.getElementById('subject'),
        error: document.getElementById('subjectError'),
        validate: (value) => {
          if (!value.trim()) return 'Subject is required';
          if (value.trim().length < 3) return 'Subject must be at least 3 characters';
          return null;
        }
      },
      message: {
        element: document.getElementById('message'),
        error: document.getElementById('messageError'),
        validate: (value) => {
          if (!value.trim()) return 'Message is required';
          if (value.trim().length < 10) return 'Message must be at least 10 characters';
          return null;
        }
      }
    };

    function validateField(fieldName) {
      const field = fields[fieldName];
      const value = field.element.value;
      const error = field.validate(value);
      
      if (error) {
        field.element.classList.add('error');
        field.error.textContent = error;
        return false;
      } else {
        field.element.classList.remove('error');
        field.error.textContent = '';
        return true;
      }
    }

    function validateForm() {
      let isValid = true;
      Object.keys(fields).forEach(fieldName => {
        if (!validateField(fieldName)) {
          isValid = false;
        }
      });
      return isValid;
    }

    // Real-time validation on blur
    Object.keys(fields).forEach(fieldName => {
      fields[fieldName].element.addEventListener('blur', () => {
        validateField(fieldName);
      });
      
      // Clear error on input
      fields[fieldName].element.addEventListener('input', () => {
        if (fields[fieldName].element.classList.contains('error')) {
          validateField(fieldName);
        }
      });
    });

    // Form submission
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (validateForm()) {
        // Simulate form submission
        const submitBtn = contactForm.querySelector('.submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const originalText = btnText.textContent;
        
        submitBtn.disabled = true;
        btnText.textContent = 'Sending...';
        
        setTimeout(() => {
          // Hide form and show success message
          contactForm.style.display = 'none';
          successMessage.style.display = 'flex';
          
          // Reset form after showing success
          setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            successMessage.style.display = 'none';
            submitBtn.disabled = false;
            btnText.textContent = originalText;
            
            // Clear any error states
            Object.keys(fields).forEach(fieldName => {
              fields[fieldName].element.classList.remove('error');
              fields[fieldName].error.textContent = '';
            });
          }, 3000);
        }, 1500);
      }
    });
  }
})();