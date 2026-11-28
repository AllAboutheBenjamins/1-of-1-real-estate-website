/**
 * 1 OF 1 PROPERTY — Application Logic (Vanilla JS + Alpine.js)
 * Single Alpine initialization, clean state management, form validation,
 * skeleton loading states, and IntersectionObserver scroll reveals with listener cleanup.
 */
(function () {
  if (window.__ONE_OF_ONE_APP_INITIALIZED__) return;
  window.__ONE_OF_ONE_APP_INITIALIZED__ = true;

  const STORAGE_KEYS = {
    SAVED: 'one_of_one_saved_residences',
    USER: 'one_of_one_active_user',
    INQUIRIES: 'one_of_one_inquiries'
  };

  function safeReadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore private-browsing quota errors
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
  }

  function isValidPhone(phone) {
    const cleaned = String(phone || '').trim();
    if (!cleaned) return true; // Optional where not required
    return /^[+]?[\d\s().-]{7,20}$/.test(cleaned);
  }

  /**
   * Lightweight IntersectionObserver for scroll-triggered reveals
   * Avoids conflicts with Alpine.js reactivity and cleans up unobserved nodes.
   */
  let scrollObserver = null;

  function initScrollObserver() {
    if (typeof window.IntersectionObserver === 'undefined') {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('reveal-visible');
      });
      return;
    }

    if (!scrollObserver) {
      scrollObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px -40px 0px',
          threshold: 0.08
        }
      );
    }

    document.querySelectorAll('.reveal-on-scroll:not(.reveal-visible)').forEach((el) => {
      scrollObserver.observe(el);
    });
  }

  window.refreshScrollReveals = function () {
    window.requestAnimationFrame(() => {
      initScrollObserver();
    });
  };

  // Register Alpine stores & components before Alpine starts
  document.addEventListener('alpine:init', () => {
    const catalog = (window.ONE_OF_ONE_DATA && window.ONE_OF_ONE_DATA.properties) || [];

    // Global Store for shared header state, saved properties, auth session, and toast notifications
    Alpine.store('app', {
      mobileMenuOpen: false,
      savedDrawerOpen: false,
      savedIds: safeReadStorage(STORAGE_KEYS.SAVED, ['solstice-pavilion']),
      currentUser: safeReadStorage(STORAGE_KEYS.USER, null),
      toast: {
        visible: false,
        message: '',
        type: 'default'
      },
      _toastTimer: null,

      toggleMobileMenu() {
        this.mobileMenuOpen = !this.mobileMenuOpen;
      },

      closeMobileMenu() {
        this.mobileMenuOpen = false;
      },

      isSaved(id) {
        return this.savedIds.includes(id);
      },

      toggleSaved(id, title) {
        const idx = this.savedIds.indexOf(id);
        if (idx > -1) {
          this.savedIds.splice(idx, 1);
          this.notify(`Removed "${title || 'Residence'}" from your private shortlist.`);
        } else {
          this.savedIds.push(id);
          this.notify(`Saved "${title || 'Residence'}" to your private shortlist.`);
        }
        safeWriteStorage(STORAGE_KEYS.SAVED, this.savedIds);
      },

      get savedCount() {
        return this.savedIds.length;
      },

      get savedProperties() {
        return catalog.filter((p) => this.savedIds.includes(p.id));
      },

      setUser(userObj) {
        this.currentUser = userObj;
        safeWriteStorage(STORAGE_KEYS.USER, userObj);
      },

      logout() {
        this.currentUser = null;
        try {
          window.localStorage.removeItem(STORAGE_KEYS.USER);
        } catch (_) {}
        this.notify('Signed out of your 1 OF 1 Private Client session.');
      },

      notify(message, type = 'default') {
        if (this._toastTimer) {
          clearTimeout(this._toastTimer);
        }
        this.toast.message = message;
        this.toast.type = type;
        this.toast.visible = true;
        this._toastTimer = setTimeout(() => {
          this.toast.visible = false;
        }, 3600);
      }
    });

    /**
     * 1. LANDING PAGE COMPONENT
     */
    Alpine.data('landingPage', () => ({
      properties: catalog,
      isLoading: true,
      searchQuery: '',
      selectedType: 'all',
      priceFilter: 'all',
      minBeds: 0,
      sortBy: 'featured',
      savedOnly: false,
      activePhilosophyTab: 'light',
      _loadTimer: null,

      // Quick Viewing Form in #contact section
      inquiryForm: {
        fullName: '',
        email: '',
        phone: '',
        preferredResidence: 'solstice-pavilion',
        preferredDate: '',
        message: ''
      },
      inquiryErrors: {},
      inquirySubmitting: false,
      inquirySuccess: false,
      inquiryReference: '',

      init() {
        // Pre-fill user details if signed in
        const user = Alpine.store('app').currentUser;
        if (user) {
          this.inquiryForm.fullName = user.name || '';
          this.inquiryForm.email = user.email || '';
        }

        // Initial skeleton loading state while property content loads
        this._loadTimer = setTimeout(() => {
          this.isLoading = false;
          window.refreshScrollReveals();
        }, 550);
      },

      destroy() {
        if (this._loadTimer) {
          clearTimeout(this._loadTimer);
        }
      },

      triggerFilterLoading() {
        if (this._loadTimer) {
          clearTimeout(this._loadTimer);
        }
        this.isLoading = true;
        this._loadTimer = setTimeout(() => {
          this.isLoading = false;
          window.refreshScrollReveals();
        }, 280);
      },

      setCategory(type) {
        if (this.selectedType === type && !this.savedOnly) return;
        this.selectedType = type;
        this.savedOnly = false;
        this.triggerFilterLoading();
      },

      toggleSavedFilter() {
        this.savedOnly = !this.savedOnly;
        this.triggerFilterLoading();
      },

      resetFilters() {
        this.searchQuery = '';
        this.selectedType = 'all';
        this.priceFilter = 'all';
        this.minBeds = 0;
        this.sortBy = 'featured';
        this.savedOnly = false;
        this.triggerFilterLoading();
      },

      get filteredProperties() {
        const q = this.searchQuery.trim().toLowerCase();
        const savedIds = Alpine.store('app').savedIds;

        const list = this.properties.filter((item) => {
          if (this.savedOnly && !savedIds.includes(item.id)) {
            return false;
          }
          if (this.selectedType !== 'all' && item.type !== this.selectedType) {
            return false;
          }
          if (Number(this.minBeds) > 0 && item.bedrooms < Number(this.minBeds)) {
            return false;
          }
          if (this.priceFilter === 'under-5m' && item.price >= 5000000) {
            return false;
          }
          if (this.priceFilter === '5m-7m' && (item.price < 5000000 || item.price > 7000000)) {
            return false;
          }
          if (this.priceFilter === 'above-7m' && item.price <= 7000000) {
            return false;
          }
          if (q) {
            const haystack = `${item.title} ${item.subtitle} ${item.location} ${item.region} ${item.type} ${item.architect}`.toLowerCase();
            if (!haystack.includes(q)) return false;
          }
          return true;
        });

        const sorted = [...list];
        if (this.sortBy === 'price-asc') {
          sorted.sort((a, b) => a.price - b.price);
        } else if (this.sortBy === 'price-desc') {
          sorted.sort((a, b) => b.price - a.price);
        } else if (this.sortBy === 'area-desc') {
          sorted.sort((a, b) => b.areaSqFt - a.areaSqFt);
        }
        return sorted;
      },

      submitQuickInquiry() {
        this.inquiryErrors = {};
        if (!this.inquiryForm.fullName || this.inquiryForm.fullName.trim().length < 2) {
          this.inquiryErrors.fullName = 'Please enter your full name.';
        }
        if (!isValidEmail(this.inquiryForm.email)) {
          this.inquiryErrors.email = 'Please enter a valid email address.';
        }
        if (this.inquiryForm.phone && !isValidPhone(this.inquiryForm.phone)) {
          this.inquiryErrors.phone = 'Please enter a valid phone number.';
        }

        if (Object.keys(this.inquiryErrors).length > 0) {
          return;
        }

        this.inquirySubmitting = true;
        setTimeout(() => {
          this.inquirySubmitting = false;
          this.inquirySuccess = true;
          this.inquiryReference = '1OF1-' + Math.floor(100000 + Math.random() * 900000);
          Alpine.store('app').notify('Private viewing request registered with our advisory desk.');
        }, 400);
      }
    }));

    /**
     * 2. PROPERTY DETAILS PAGE COMPONENT
     */
    Alpine.data('propertyDetailsPage', () => ({
      properties: catalog,
      property: catalog[0] || null,
      isLoading: true,
      activeImageIndex: 0,
      lightboxOpen: false,
      activeTab: 'overview',
      _loadTimer: null,
      _keyHandler: null,

      // Contact Agent / Book Viewing Form State
      viewingMode: 'in-person',
      contactForm: {
        name: '',
        email: '',
        phone: '',
        preferredDate: '',
        preferredTime: '11:00 AM',
        message: ''
      },
      contactErrors: {},
      isSubmitting: false,
      bookingConfirmed: false,
      bookingReference: '',

      init() {
        // Parse ?id= query param
        const params = new URLSearchParams(window.location.search);
        const requestedId = params.get('id');
        if (requestedId) {
          const match = this.properties.find((p) => p.id === requestedId);
          if (match) {
            this.property = match;
          }
        }

        this.prefillContactForm();

        // Set default preferred date (3 days out)
        const d = new Date();
        d.setDate(d.getDate() + 3);
        this.contactForm.preferredDate = d.toISOString().split('T')[0];

        // Skeleton loading state on initial load
        this._loadTimer = setTimeout(() => {
          this.isLoading = false;
          window.refreshScrollReveals();
        }, 480);

        // Keyboard navigation for gallery lightbox with cleanup
        this._keyHandler = (e) => {
          if (!this.lightboxOpen) return;
          if (e.key === 'Escape') {
            this.closeLightbox();
          } else if (e.key === 'ArrowRight') {
            this.nextImage();
          } else if (e.key === 'ArrowLeft') {
            this.prevImage();
          }
        };
        window.addEventListener('keydown', this._keyHandler);
      },

      destroy() {
        if (this._loadTimer) {
          clearTimeout(this._loadTimer);
        }
        if (this._keyHandler) {
          window.removeEventListener('keydown', this._keyHandler);
        }
      },

      prefillContactForm() {
        const user = Alpine.store('app').currentUser;
        if (user) {
          this.contactForm.name = user.name || '';
          this.contactForm.email = user.email || '';
          this.contactForm.phone = user.phone || '';
        }
        if (this.property) {
          this.contactForm.message = `Private viewing request for ${this.property.title}.`;
        }
      },

      selectProperty(id) {
        const found = this.properties.find((p) => p.id === id);
        if (!found || (this.property && this.property.id === id)) return;

        if (this._loadTimer) {
          clearTimeout(this._loadTimer);
        }

        this.isLoading = true;
        this.bookingConfirmed = false;
        this.contactErrors = {};

        // Update URL cleanly without full page reload
        try {
          const url = new URL(window.location.href);
          url.searchParams.set('id', id);
          window.history.pushState({}, '', url);
        } catch (_) {}

        window.scrollTo({ top: 0, behavior: 'smooth' });

        this._loadTimer = setTimeout(() => {
          this.property = found;
          this.activeImageIndex = 0;
          this.activeTab = 'overview';
          this.prefillContactForm();
          this.isLoading = false;
          window.refreshScrollReveals();
        }, 420);
      },

      get currentGalleryImage() {
        if (!this.property || !this.property.gallery || !this.property.gallery.length) {
          return { src: '', caption: '' };
        }
        return this.property.gallery[this.activeImageIndex] || this.property.gallery[0];
      },

      setActiveImage(index) {
        if (!this.property || !this.property.gallery) return;
        if (index >= 0 && index < this.property.gallery.length) {
          this.activeImageIndex = index;
        }
      },

      nextImage() {
        if (!this.property || !this.property.gallery) return;
        this.activeImageIndex = (this.activeImageIndex + 1) % this.property.gallery.length;
      },

      prevImage() {
        if (!this.property || !this.property.gallery) return;
        this.activeImageIndex =
          (this.activeImageIndex - 1 + this.property.gallery.length) % this.property.gallery.length;
      },

      openLightbox(index) {
        if (typeof index === 'number') {
          this.activeImageIndex = index;
        }
        this.lightboxOpen = true;
      },

      closeLightbox() {
        this.lightboxOpen = false;
      },

      get relatedProperties() {
        if (!this.property) return [];
        return this.properties.filter((p) => p.id !== this.property.id).slice(0, 3);
      },

      validateContactField(field) {
        const errors = { ...this.contactErrors };
        if (field === 'name') {
          if (!this.contactForm.name || this.contactForm.name.trim().length < 2) {
            errors.name = 'Please enter your full name.';
          } else {
            delete errors.name;
          }
        }
        if (field === 'email') {
          if (!isValidEmail(this.contactForm.email)) {
            errors.email = 'Please enter a valid email address.';
          } else {
            delete errors.email;
          }
        }
        if (field === 'phone') {
          if (!this.contactForm.phone || !isValidPhone(this.contactForm.phone)) {
            errors.phone = 'Please provide a contact telephone number.';
          } else {
            delete errors.phone;
          }
        }
        if (field === 'message') {
          if (!this.contactForm.message || this.contactForm.message.trim().length < 10) {
            errors.message = 'Please include a short note (at least 10 characters).';
          } else {
            delete errors.message;
          }
        }
        this.contactErrors = errors;
      },

      submitAgentContact() {
        this.validateContactField('name');
        this.validateContactField('email');
        this.validateContactField('phone');
        this.validateContactField('message');

        if (!this.contactForm.preferredDate) {
          this.contactErrors.preferredDate = 'Please select a preferred viewing date.';
        } else {
          delete this.contactErrors.preferredDate;
        }

        if (Object.keys(this.contactErrors).length > 0) {
          return;
        }

        this.isSubmitting = true;
        setTimeout(() => {
          this.isSubmitting = false;
          this.bookingConfirmed = true;
          this.bookingReference = 'PV-' + Math.floor(100000 + Math.random() * 900000);

          const savedInquiries = safeReadStorage(STORAGE_KEYS.INQUIRIES, []);
          savedInquiries.unshift({
            reference: this.bookingReference,
            propertyId: this.property.id,
            propertyTitle: this.property.title,
            viewingMode: this.viewingMode,
            date: this.contactForm.preferredDate,
            time: this.contactForm.preferredTime,
            clientName: this.contactForm.name,
            clientEmail: this.contactForm.email,
            createdAt: new Date().toISOString()
          });
          safeWriteStorage(STORAGE_KEYS.INQUIRIES, savedInquiries);

          Alpine.store('app').notify(
            `Viewing request confirmed with ${this.property.agent.name}.`
          );
        }, 420);
      }
    }));

    /**
     * 3. LOGIN PAGE COMPONENT
     */
    Alpine.data('loginPage', () => ({
      email: '',
      password: '',
      rememberMe: true,
      showPassword: false,
      touched: {
        email: false,
        password: false
      },
      errors: {
        email: '',
        password: '',
        general: ''
      },
      isSubmitting: false,
      loginSuccess: false,

      // Password Reset Modal State
      resetModalOpen: false,
      resetEmail: '',
      resetError: '',
      resetSent: false,

      validateField(field) {
        this.touched[field] = true;
        this.errors.general = '';

        if (field === 'email') {
          if (!this.email.trim()) {
            this.errors.email = 'Email address is required.';
          } else if (!isValidEmail(this.email)) {
            this.errors.email = 'Please enter a valid email address (e.g., name@domain.com).';
          } else {
            this.errors.email = '';
          }
        }

        if (field === 'password') {
          if (!this.password) {
            this.errors.password = 'Password is required.';
          } else if (this.password.length < 8) {
            this.errors.password = 'Password must be at least 8 characters long.';
          } else {
            this.errors.password = '';
          }
        }
      },

      fillDemoCredentials() {
        this.email = 'client@1of1property.com';
        this.password = 'Architecture2026!';
        this.errors = { email: '', password: '', general: '' };
        this.touched = { email: true, password: true };
        Alpine.store('app').notify('Demo Private Client credentials populated.');
      },

      submitLogin() {
        this.validateField('email');
        this.validateField('password');

        if (this.errors.email || this.errors.password) {
          return;
        }

        this.isSubmitting = true;
        setTimeout(() => {
          this.isSubmitting = false;
          this.loginSuccess = true;

          const namePart = this.email.split('@')[0].replace(/[._-]/g, ' ');
          const formattedName = namePart
            .split(' ')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ');

          Alpine.store('app').setUser({
            name: formattedName || 'Private Client',
            email: this.email.trim(),
            role: 'Private Portfolio Member',
            loggedInAt: new Date().toISOString()
          });

          Alpine.store('app').notify('Welcome back to 1 OF 1 PROPERTY.');
        }, 420);
      },

      submitPasswordReset() {
        this.resetError = '';
        if (!isValidEmail(this.resetEmail)) {
          this.resetError = 'Please enter a valid registered email address.';
          return;
        }
        this.resetSent = true;
      }
    }));

    /**
     * 4. REGISTRATION PAGE COMPONENT
     */
    Alpine.data('registerPage', () => ({
      fullName: '',
      email: '',
      phone: '',
      clientProfile: 'Private Buyer',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
      showPassword: false,
      showConfirmPassword: false,
      touched: {},
      errors: {},
      isSubmitting: false,
      registrationSuccess: false,

      validateField(field) {
        this.touched[field] = true;
        const nextErrors = { ...this.errors };

        if (field === 'fullName') {
          if (!this.fullName.trim()) {
            nextErrors.fullName = 'Full name is required.';
          } else if (this.fullName.trim().length < 2) {
            nextErrors.fullName = 'Please enter at least 2 characters.';
          } else {
            delete nextErrors.fullName;
          }
        }

        if (field === 'email') {
          if (!this.email.trim()) {
            nextErrors.email = 'Email address is required.';
          } else if (!isValidEmail(this.email)) {
            nextErrors.email = 'Please enter a valid email address.';
          } else {
            delete nextErrors.email;
          }
        }

        if (field === 'phone') {
          if (this.phone.trim() && !isValidPhone(this.phone)) {
            nextErrors.phone = 'Please enter a valid telephone number.';
          } else {
            delete nextErrors.phone;
          }
        }

        if (field === 'password') {
          if (!this.password) {
            nextErrors.password = 'Password is required.';
          } else if (this.password.length < 8) {
            nextErrors.password = 'Password must be at least 8 characters long.';
          } else if (!/[A-Z]/.test(this.password) || !/[0-9]/.test(this.password)) {
            nextErrors.password = 'Include at least 1 uppercase letter and 1 number.';
          } else {
            delete nextErrors.password;
          }

          if (this.touched.confirmPassword) {
            if (this.confirmPassword !== this.password) {
              nextErrors.confirmPassword = 'Passwords do not match.';
            } else {
              delete nextErrors.confirmPassword;
            }
          }
        }

        if (field === 'confirmPassword') {
          if (!this.confirmPassword) {
            nextErrors.confirmPassword = 'Please confirm your password.';
          } else if (this.confirmPassword !== this.password) {
            nextErrors.confirmPassword = 'Passwords do not match.';
          } else {
            delete nextErrors.confirmPassword;
          }
        }

        if (field === 'acceptTerms') {
          if (!this.acceptTerms) {
            nextErrors.acceptTerms = 'You must accept the Private Client Terms & Confidentiality Agreement.';
          } else {
            delete nextErrors.acceptTerms;
          }
        }

        this.errors = nextErrors;
      },

      get passwordStrength() {
        const pwd = this.password || '';
        if (!pwd) {
          return { score: 0, label: 'Min. 8 chars, 1 uppercase, 1 number', colorClass: 'bg-sand' };
        }
        let score = 0;
        if (pwd.length >= 8) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd) || pwd.length >= 12) score++;

        const labels = ['Too Short', 'Weak', 'Fair', 'Good', 'Strong'];
        const colors = [
          'bg-terracotta',
          'bg-terracotta',
          'bg-amber-500',
          'bg-charcoal',
          'bg-sage'
        ];

        return {
          score,
          label: labels[score],
          colorClass: colors[score]
        };
      },

      submitRegistration() {
        ['fullName', 'email', 'phone', 'password', 'confirmPassword', 'acceptTerms'].forEach((f) =>
          this.validateField(f)
        );

        if (Object.keys(this.errors).length > 0) {
          return;
        }

        this.isSubmitting = true;
        setTimeout(() => {
          this.isSubmitting = false;
          this.registrationSuccess = true;

          Alpine.store('app').setUser({
            name: this.fullName.trim(),
            email: this.email.trim(),
            phone: this.phone.trim(),
            role: this.clientProfile,
            loggedInAt: new Date().toISOString()
          });

          Alpine.store('app').notify('Private Client account created for ' + this.fullName.trim() + '.');
        }, 450);
      }
    }));
  });

  // Smooth anchor scrolling & initial scroll reveal setup on DOMContentLoaded
  function onReady() {
    initScrollObserver();

    // Close mobile menu when resizing to desktop breakpoint
    const onResize = () => {
      if (window.innerWidth >= 1024 && window.Alpine && Alpine.store('app')) {
        Alpine.store('app').closeMobileMenu();
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Clean up observer on pagehide
    window.addEventListener(
      'pagehide',
      () => {
        if (scrollObserver) {
          scrollObserver.disconnect();
        }
        window.removeEventListener('resize', onResize);
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }
})();
