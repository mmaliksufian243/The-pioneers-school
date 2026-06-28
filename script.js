/* script.js - Pioneers School Islamabad Custom Interactive Script */

// Data Constants
const TESTIMONIALS = [
  {
    text: "Deciding to register our two boys in Pioneers’ Montessori Wing is easily the best parenting choice we have made. The teachers possess an absolute warmth, and the monthly payment structure is incredibly convenient. The progress tracking is extremely interactive and transparent.",
    author: "Sobia Khan",
    relation: "Mother of Montessori wing & Grade 2 Kids",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    text: "The Pioneers School has completely transformed my daughter's interest in mathematics and sciences. Their hands-on experiment labs, science model exhibitions, and highly structured computer labs are unmatched in Ghori Town.",
    author: "Dr. Adeel Rehman",
    relation: "Father of Grade 6 & 8 Students",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    text: "Outstanding Matric results! The board revision mock sessions organized by the senior faculty completely eliminated my son’s BISE board exam anxiety, helping him secure 1050+ marks. The character-development lectures are exemplary.",
    author: "Muhammad Faisal",
    relation: "Parent of Matriculate Alumni (Class of 2024)",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  }
];

const GALLERY_ITEMS = [
  {
    id: '1',
    title: 'Our Main Academic Campus',
    category: 'campus',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80',
    description: 'The elegant brick entrance of Ghori Town’s leading school building.'
  },
  {
    id: '2',
    title: 'Active Scientific Laboratories',
    category: 'events',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
    description: 'Secondary grade kids doing practical testing during chemistry modules.'
  },
  {
    id: '3',
    title: 'Bright Montessori Playroom',
    category: 'classrooms',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80',
    description: 'Specially structured play area featuring sensory wooden toys and coloring desks.'
  },
  {
    id: '4',
    title: 'Inter-School Sports Day Match',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&w=1000&q=80',
    description: 'Active young pioneers doing coordination exercises on the playground field.'
  },
  {
    id: '5',
    title: 'Creative Acrylic Painting Class',
    category: 'activities',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80',
    description: 'Fostering artistic intelligence, color theory, and fine hand motor skills.'
  },
  {
    id: '6',
    title: 'Digital IT Computing Lab',
    category: 'campus',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80',
    description: 'State-of-the-art computers equipped with typing modules and logical play tools.'
  },
  {
    id: '7',
    title: 'Annual Speech & Awards Ceremony',
    category: 'events',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
    description: 'Celebrating high board achievers and outstanding moral role models.'
  },
  {
    id: '8',
    title: 'Primary Grade Reading Circle',
    category: 'classrooms',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=80',
    description: 'Comfortable project desks designed to stimulate visual reading circles and logic drills.'
  },
  {
    id: '9',
    title: 'Physical Gymnastics Drills',
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1516534775068-ba3e84589d90?auto=format&fit=crop&w=1000&q=80',
    description: 'Daily outdoor assemblies with active stretching and patriotic songs.'
  }
];

// App State
let currentPage = 'home';
let testimonialIndex = 0;
let carouselInterval = null;
let currentGalleryFilter = 'all';
let currentLightboxIndex = null;
let currentLightboxItems = [...GALLERY_ITEMS];

// DOM Load Handlers
document.addEventListener('DOMContentLoaded', () => {
  // Page routing listeners
  initNavigation();
  
  // Custom scroll listener for sticky nav style toggling
  initScrollEffects();
  
  // Carousel initializations
  initTestimonialCarousel();
  
  // Counter Increments (Lazy trigger with Observer)
  initStatsCounters();
  
  // FAQ toggles initialization
  initFaqAccordion();
  
  // Admissions admissions form logic
  initAdmissionsForm();
  
  // Contact page form logic
  initContactForm();
  
  // Gallery render and filters logic
  initGalleryFilterAndLightbox();
  
  // Render lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

/* =========================================
   NAVIGATION & PAGE ROUTING
   ========================================= */
function initNavigation() {
  const navButtons = document.querySelectorAll('[data-page]');
  const viewSections = document.querySelectorAll('.view-section');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuBtnOpen = document.getElementById('menuBtnOpen');
  const menuBtnClose = document.getElementById('menuBtnClose');

  // Page routing handler
  window.navigateToPage = function(pageId) {
    if (!pageId) return;
    currentPage = pageId;
    
    // Smooth transition
    viewSections.forEach(section => {
      section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(`view-${pageId}`);
    if (targetSection) {
      targetSection.classList.add('active');
    }
    
    // Update active state in nav elements
    document.querySelectorAll('[data-page]').forEach(btn => {
      if (btn.getAttribute('data-page') === pageId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Reset page view details if needed
    if (pageId === 'gallery') {
      filterGallery('all');
    }
    
    // Back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Close mobile menu
    if (mobileDrawer) {
      mobileDrawer.classList.remove('active');
    }
  };

  // Nav link click event
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const pageId = btn.getAttribute('data-page');
      navigateToPage(pageId);
    });
  });

  // Mobile Drawer toggles
  if (menuBtnOpen && mobileDrawer) {
    menuBtnOpen.addEventListener('click', () => {
      mobileDrawer.classList.add('active');
    });
  }

  if (menuBtnClose && mobileDrawer) {
    menuBtnClose.addEventListener('click', () => {
      mobileDrawer.classList.remove('active');
    });
  }
}

/* =========================================
   HEADER SCROLL & FLOATING NAVS
   ========================================= */
function initScrollEffects() {
  const headerElement = document.getElementById('mainHeader');
  
  window.addEventListener('scroll', () => {
    if (!headerElement) return;
    if (window.scrollY > 80) {
      headerElement.classList.add('header-scrolled');
      headerElement.classList.remove('header-top');
    } else {
      headerElement.classList.remove('header-scrolled');
      headerElement.classList.add('header-top');
    }
  });
}

/* =========================================
   STATS COUNTER INCREMENTS
   ========================================= */
function initStatsCounters() {
  const statsSection = document.getElementById('statsSection');
  if (!statsSection) return;

  const counters = [
    { id: 'counterStudents', target: 450, suffix: '+' },
    { id: 'counterStaff', target: 25, suffix: '+' },
    { id: 'counterMatric', target: 100, suffix: '%' },
    { id: 'counterRatio', target: 15, suffix: ':1' }
  ];

  let triggered = false;

  const countUp = () => {
    counters.forEach(counterItem => {
      const el = document.getElementById(counterItem.id);
      if (!el) return;
      
      let currentVal = 0;
      const duration = 1500; // ms
      const stepTime = Math.abs(Math.floor(duration / counterItem.target));
      
      const timer = setInterval(() => {
        currentVal += Math.ceil(counterItem.target / 50); // fast increment steps
        if (currentVal >= counterItem.target) {
          currentVal = counterItem.target;
          clearInterval(timer);
        }
        
        // Custom formatting
        if (counterItem.id === 'counterRatio') {
          el.innerText = `15:1`;
          clearInterval(timer);
        } else {
          el.innerText = `${currentVal}${counterItem.suffix}`;
        }
      }, 30);
    });
  };

  // Intersection Observer to trigger counter when visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        countUp();
        observer.unobserve(statsSection);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(statsSection);
}

/* =========================================
   TESTIMONIALS CAROUSEL
   ========================================= */
function initTestimonialCarousel() {
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  
  const updateSlide = () => {
    const slide = TESTIMONIALS[testimonialIndex];
    if (!slide) return;

    // Select dynamic elements
    const textEl = document.getElementById('testimonialText');
    const authorEl = document.getElementById('testimonialAuthor');
    const relationEl = document.getElementById('testimonialRelation');
    const avatarEl = document.getElementById('testimonialAvatar');
    const starsEl = document.getElementById('testimonialStars');

    if (textEl) textEl.innerText = slide.text;
    if (authorEl) authorEl.innerText = slide.author;
    if (relationEl) relationEl.innerText = slide.relation;
    if (avatarEl) avatarEl.src = slide.avatar;

    // Render stars
    if (starsEl) {
      starsEl.innerHTML = '';
      for (let i = 0; i < slide.stars; i++) {
        const starIcon = document.createElement('i');
        starIcon.setAttribute('data-lucide', 'star');
        starIcon.className = 'w-5 h-5 text-brand-accent fill-brand-accent';
        starsEl.appendChild(starIcon);
      }
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }
  };

  const startAutoPlay = () => {
    clearInterval(carouselInterval);
    carouselInterval = setInterval(() => {
      testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
      updateSlide();
    }, 6000);
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      testimonialIndex = (testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      updateSlide();
      startAutoPlay(); // Reset timer
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
      updateSlide();
      startAutoPlay(); // Reset timer
    });
  }

  // Initial load
  updateSlide();
  startAutoPlay();
}

/* =========================================
   FAQ ACCORDION DRAWERS
   ========================================= */
function initFaqAccordion() {
  const faqBoxes = document.querySelectorAll('.faq-box');
  
  faqBoxes.forEach(box => {
    const btn = box.querySelector('.faq-header-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isActive = box.classList.contains('active');
      
      // Close all other accordion entries
      faqBoxes.forEach(otherBox => {
        otherBox.classList.remove('active');
      });
      
      // Toggle active state
      if (!isActive) {
        box.classList.add('active');
      }
    });
  });
}

/* =========================================
   ADMISSIONS HUB TAB & FORM HANDLER
   ========================================= */
function initAdmissionsForm() {
  // Sub-tabs Info vs Form switcher
  const tabBtnInfo = document.getElementById('tabBtnInfo');
  const tabBtnForm = document.getElementById('tabBtnForm');
  const tabStageInfo = document.getElementById('tabStageInfo');
  const tabStageForm = document.getElementById('tabStageForm');

  const switchAdmissionsTab = (tabId) => {
    if (tabId === 'info') {
      tabBtnInfo.classList.add('active');
      tabBtnForm.classList.remove('active');
      tabStageInfo.classList.add('active');
      tabStageForm.classList.remove('active');
    } else {
      tabBtnInfo.classList.remove('active');
      tabBtnForm.classList.add('active');
      tabStageInfo.classList.remove('active');
      tabStageForm.classList.add('active');
    }
  };

  if (tabBtnInfo && tabBtnForm) {
    tabBtnInfo.addEventListener('click', () => switchAdmissionsTab('info'));
    tabBtnForm.addEventListener('click', () => switchAdmissionsTab('form'));
  }

  window.switchToAdmissionsForm = function() {
    navigateToPage('admissions');
    switchAdmissionsTab('form');
  };

  // Form Fields Submission and Validation
  const admissionForm = document.getElementById('admissionForm');
  const successScreen = document.getElementById('admissionSuccessScreen');
  const alertErr = document.getElementById('admissionFormErrorAlert');

  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let hasError = false;

      // Fields to validate
      const fields = [
        { id: 'studentName', errorId: 'errStudentName', msg: 'Student name is required' },
        { id: 'fatherName', errorId: 'errFatherName', msg: 'Father / Guardian name is required' },
        { id: 'dob', errorId: 'errDob', msg: 'Date of birth is required' },
        { id: 'guardianCNIC', errorId: 'errGuardianCNIC', msg: 'Guardian CNIC is required' },
        { id: 'contactNumber', errorId: 'errContactNumber', msg: 'Contact phone number is required' },
        { id: 'emailAddress', errorId: 'errEmailAddress', msg: 'Email address is required' },
        { id: 'currentAddress', errorId: 'errCurrentAddress', msg: 'Residential address is required' }
      ];

      fields.forEach(field => {
        const inputEl = document.getElementById(field.id);
        const errEl = document.getElementById(field.errorId);
        const groupEl = inputEl.closest('.form-input-group');

        if (!inputEl.value.trim()) {
          hasError = true;
          if (errEl) errEl.innerText = field.msg;
          if (groupEl) groupEl.classList.add('has-error');
        } else {
          if (errEl) errEl.innerText = '';
          if (groupEl) groupEl.classList.remove('has-error');
        }
      });

      if (hasError) {
        if (alertErr) alertErr.classList.remove('hidden');
        window.scrollTo({ top: 300, behavior: 'smooth' });
      } else {
        if (alertErr) alertErr.classList.add('hidden');
        
        // Collect receipt metrics
        const sName = document.getElementById('studentName').value;
        const fName = document.getElementById('fatherName').value;
        const gLevel = document.getElementById('gradeLevel').value;
        const cnic = document.getElementById('guardianCNIC').value;
        const phone = document.getElementById('contactNumber').value;

        // Render success card data receipt
        document.getElementById('receiptStudentName').innerText = sName;
        document.getElementById('receiptFatherName').innerText = fName;
        document.getElementById('receiptGradeLevel').innerText = gLevel;
        document.getElementById('receiptCNIC').innerText = cnic;
        document.getElementById('receiptPhone').innerText = phone;

        // Show success screen inside card
        admissionForm.classList.add('hidden');
        if (successScreen) successScreen.classList.remove('hidden');
      }
    });
  }

  // Reset admission form click helper
  window.resetAdmissionForm = function() {
    if (admissionForm) {
      admissionForm.reset();
      admissionForm.classList.remove('hidden');
    }
    if (successScreen) successScreen.classList.add('hidden');
    if (alertErr) alertErr.classList.add('hidden');
    
    // Clear validation borders
    document.querySelectorAll('.form-input-group').forEach(el => {
      el.classList.remove('has-error');
    });
    document.querySelectorAll('.input-error-msg').forEach(el => {
      el.innerText = '';
    });
  };
}

/* =========================================
   CONTACT ENQUIRY FORM LOGIC
   ========================================= */
function initContactForm() {
  const contactForm = document.getElementById('contactEnquiryForm');
  const contactSuccessStage = document.getElementById('contactSuccessStage');
  const contactAlertErr = document.getElementById('contactFormErrorAlert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let hasError = false;

      // Contact validation parameters
      const contactFields = [
        { id: 'contactName', errorId: 'errContactName', msg: 'Full name is required' },
        { id: 'contactEmail', errorId: 'errContactEmail', msg: 'Email address is required' },
        { id: 'contactPhone', errorId: 'errContactPhone', msg: 'Phone number is required' },
        { id: 'contactSubject', errorId: 'errContactSubject', msg: 'Subject line is required' },
        { id: 'contactMessage', errorId: 'errContactMessage', msg: 'Message details are required' }
      ];

      contactFields.forEach(field => {
        const inputEl = document.getElementById(field.id);
        const errEl = document.getElementById(field.errorId);
        const groupEl = inputEl.closest('.form-input-group');

        if (!inputEl.value.trim()) {
          hasError = true;
          if (errEl) errEl.innerText = field.msg;
          if (groupEl) groupEl.classList.add('has-error');
        } else {
          if (errEl) errEl.innerText = '';
          if (groupEl) groupEl.classList.remove('has-error');
        }
      });

      if (hasError) {
        if (contactAlertErr) contactAlertErr.classList.remove('hidden');
      } else {
        if (contactAlertErr) contactAlertErr.classList.add('hidden');
        
        // Show success screen
        contactForm.classList.add('hidden');
        if (contactSuccessStage) contactSuccessStage.classList.remove('hidden');
      }
    });
  }

  // Reset function
  window.resetContactForm = function() {
    if (contactForm) {
      contactForm.reset();
      contactForm.classList.remove('hidden');
    }
    if (contactSuccessStage) contactSuccessStage.classList.add('hidden');
    if (contactAlertErr) contactAlertErr.classList.add('hidden');
    
    // Clear validation borders
    document.querySelectorAll('.form-input-group').forEach(el => {
      el.classList.remove('has-error');
    });
    document.querySelectorAll('.input-error-msg').forEach(el => {
      el.innerText = '';
    });
  };
}

/* =========================================
   GALLERY MASONRY FILTERS & INTERACTIVE LIGHTBOX
   ========================================= */
function initGalleryFilterAndLightbox() {
  const filterBtns = document.querySelectorAll('[data-gallery-filter]');
  const galleryGrid = document.getElementById('galleryGrid');

  // Trigger media element filtering
  window.filterGallery = function(category) {
    currentGalleryFilter = category;
    
    // Toggle active state on buttons
    filterBtns.forEach(btn => {
      if (btn.getAttribute('data-gallery-filter') === category) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Populate filtered subset
    currentLightboxItems = category === 'all' 
      ? GALLERY_ITEMS 
      : GALLERY_ITEMS.filter(item => item.category === category);

    // Re-render gallery cards to toggle visibility
    renderGalleryGrid();
  };

  // Attach filter events
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-gallery-filter');
      filterGallery(cat);
    });
  });

  // Render HTML grid based on static items and filter toggles
  function renderGalleryGrid() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';

    if (currentLightboxItems.length === 0) {
      galleryGrid.innerHTML = `<div class="text-center py-12 text-gray-500 w-full col-span-3">No photos found in this category.</div>`;
      return;
    }

    currentLightboxItems.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'gallery-card';
      card.setAttribute('onclick', `openLightbox(${index})`);
      
      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="gallery-card-hover-mask"></div>
        <div class="gallery-card-hover-content">
          <div class="gallery-eye-badge">
            <i data-lucide="eye" class="w-5 h-5 text-white"></i>
          </div>
          <div class="gallery-card-details">
            <span class="gallery-card-category">${item.category}</span>
            <h3 class="font-display font-bold">${item.title}</h3>
            <p>${item.description}</p>
          </div>
        </div>
      `;
      galleryGrid.appendChild(card);
    });

    // Refresh icons inside dynamically appended cards
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  // Lightbox opening logic
  window.openLightbox = function(index) {
    currentLightboxIndex = index;
    const item = currentLightboxItems[index];
    if (!item) return;

    const lightbox = document.getElementById('lightboxModal');
    if (!lightbox) return;

    // Render lightbox data
    document.getElementById('lightboxImg').src = item.image;
    document.getElementById('lightboxImg').alt = item.title;
    document.getElementById('lightboxTitle').innerText = item.title;
    document.getElementById('lightboxDesc').innerText = item.description;
    
    // Status metrics
    document.getElementById('lightboxMetrics').innerHTML = `
      Photo <strong>${index + 1}</strong> of <strong>${currentLightboxItems.length}</strong> - <strong class="text-brand-secondary">${item.category.toUpperCase()}</strong>
    `;

    // Open lightbox
    lightbox.classList.add('active');
  };

  // Lightbox close
  window.closeLightbox = function() {
    const lightbox = document.getElementById('lightboxModal');
    if (lightbox) {
      lightbox.classList.remove('active');
    }
  };

  // Navigation handlers inside lightbox stage
  window.lightboxPrev = function() {
    if (currentLightboxIndex === null) return;
    const len = currentLightboxItems.length;
    currentLightboxIndex = (currentLightboxIndex - 1 + len) % len;
    openLightbox(currentLightboxIndex);
  };

  window.lightboxNext = function() {
    if (currentLightboxIndex === null) return;
    const len = currentLightboxItems.length;
    currentLightboxIndex = (currentLightboxIndex + 1) % len;
    openLightbox(currentLightboxIndex);
  };

  // Keyboard navigation for Lightbox
  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightboxModal');
    if (!lightbox || !lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      lightboxPrev();
    } else if (e.key === 'ArrowRight') {
      lightboxNext();
    }
  });

  // Initial grid render
  renderGalleryGrid();
}
