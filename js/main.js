/**
 * 1 OF 1 PROPERTY — Unified Vite + Alpine.js Entry Module
 * Single Alpine initialization with unified dropdown navigation, per-image skeleton loading,
 * property search/filters, gallery controls, form validation, and IntersectionObserver cleanup.
 */
import Alpine from 'alpinejs';
import { PROPERTIES, REVIEWS, HERO_MEDIA, AUTH_MEDIA } from './properties-data.js';

if (!window.__ONE_OF_ONE_BOOTED__) {
  window.__ONE_OF_ONE_BOOTED__ = true;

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
    if (!cleaned) return true;
    return /^[+]?[\d\s().-]{7,20}$/.test(cleaned);
  }

  /**
   * Lightweight IntersectionObserver for scroll-triggered reveals
   */
  let scrollObserver = null;

  function initScrollObserver() {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof window.IntersectionObserver === 'undefined') {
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
          rootMargin: '0px 0px -36px 0px',
          threshold: 0.06
        }
      );
    }

    document.querySelectorAll('.reveal-on-scroll:not(.reveal-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        el.classList.add('reveal-visible');
      } else {
        scrollObserver.observe(el);
      }
    });
  }

  function refreshScrollReveals() {
    window.requestAnimationFrame(() => initScrollObserver());
  }

  // Global Alpine Store
  Alpine.store('app', {
    navMenuOpen: false,
    savedIds: safeReadStorage(STORAGE_KEYS.SAVED, ['solstice-pavilion']),
    currentUser: safeReadStorage(STORAGE_KEYS.USER, null),
    toast: {
      visible: false,
      message: ''
    },
    _toastTimer: null,

    toggleNavMenu() {
      this.navMenuOpen = !this.navMenuOpen;
    },

    closeNavMenu() {
      this.navMenuOpen = false;
    },

    isSaved(id) {
      return this.savedIds.includes(id);
    },

    toggleSaved(id, title) {
      const idx = this.savedIds.indexOf(id);
      if (idx > -1) {
        this.savedIds.splice(idx, 1);
        this.notify(`Removed "${title || 'Residence'}" from shortlist.`);
      } else {
        this.savedIds.push(id);
        this.notify(`Saved "${title || 'Residence'}" to shortlist.`);
      }
      safeWriteStorage(STORAGE_KEYS.SAVED, this.savedIds);
    },

    get savedCount() {
      return this.savedIds.length;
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
      this.notify('Signed out of your 1 OF 1 session.');
    },

    notify(message) {
      if (this._toastTimer) clearTimeout(this._toastTimer);
      this.toast.message = message;
      this.toast.visible = true;
      this._toastTimer = setTimeout(() => {
        this.toast.visible = false;
      }, 3200);
    }
  });

  /**
   * Reusable Lightweight Image Skeleton Component
   * Displays .skeleton-shimmer while an image or animated WebP loads, then fades it in smoothly.
   */
  Alpine.data('imageSkeleton', () => ({
    loaded: false,
    init() {
      this.$nextTick(() => {
        const img = this.$el.querySelector('img');
        if (img && img.complete && img.naturalWidth > 0) {
          this.loaded = true;
        }
      });
    },
    markLoaded() {
      this.loaded = true;
    }
  }));

  /**
   * 1. LANDING PAGE COMPONENT
   */
  Alpine.data('landingPage', () => ({
    properties: PROPERTIES,
    reviews: REVIEWS,
    heroMedia: HERO_MEDIA,
    isLoading: true,
    filterPanelOpen: false,
    searchQuery: '',
    selectedType: 'all',
    priceFilter: 'all',
    minBeds: 0,
    sortBy: 'featured',
    savedOnly: false,
    _loadTimer: null,

    // Book an Inspection Form
    inquiryForm: {
      fullName: '',
      email: '',
      preferredResidence: 'solstice-pavilion'
    },
    residenceDropdownOpen: false,
    residenceHighlightedIndex: 0,
    _lastKeyActionAt: 0,
    inquiryErrors: {},
    inquirySubmitting: false,
    inquirySuccess: false,
    inquiryReference: '',

    get selectedResidenceObj() {
      return (
        this.properties.find((p) => p.id === this.inquiryForm.preferredResidence) ||
        this.properties[0]
      );
    },

    toggleResidenceDropdown(isKeyboard = false) {
      if (!isKeyboard && Date.now() - this._lastKeyActionAt < 300) return;
      this.residenceDropdownOpen = !this.residenceDropdownOpen;
      if (this.residenceDropdownOpen) {
        const idx = this.properties.findIndex(
          (p) => p.id === this.inquiryForm.preferredResidence
        );
        this.residenceHighlightedIndex = idx >= 0 ? idx : 0;
      }
    },

    closeResidenceDropdown(returnFocus = false) {
      if (!this.residenceDropdownOpen) return;
      this.residenceDropdownOpen = false;
      if (returnFocus && this.$refs.residenceTrigger) {
        this.$nextTick(() => this.$refs.residenceTrigger.focus());
      }
    },

    selectResidenceOption(id, returnFocus = true) {
      this.inquiryForm.preferredResidence = id;
      const idx = this.properties.findIndex((p) => p.id === id);
      if (idx >= 0) this.residenceHighlightedIndex = idx;
      this.closeResidenceDropdown(returnFocus);
    },

    handleResidenceKeydown(event) {
      const count = this.properties.length;
      if (!count) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (!this.residenceDropdownOpen) {
          this.toggleResidenceDropdown(true);
        } else {
          this.residenceHighlightedIndex = (this.residenceHighlightedIndex + 1) % count;
        }
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (!this.residenceDropdownOpen) {
          this.toggleResidenceDropdown(true);
        } else {
          this.residenceHighlightedIndex = (this.residenceHighlightedIndex - 1 + count) % count;
        }
      } else if (event.key === 'Home' && this.residenceDropdownOpen) {
        event.preventDefault();
        this.residenceHighlightedIndex = 0;
      } else if (event.key === 'End' && this.residenceDropdownOpen) {
        event.preventDefault();
        this.residenceHighlightedIndex = count - 1;
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        this._lastKeyActionAt = Date.now();
        if (this.residenceDropdownOpen) {
          const chosen = this.properties[this.residenceHighlightedIndex];
          if (chosen) this.selectResidenceOption(chosen.id, true);
          else this.closeResidenceDropdown(true);
        } else {
          this.toggleResidenceDropdown(true);
        }
      } else if (event.key === 'Escape' && this.residenceDropdownOpen) {
        event.preventDefault();
        this._lastKeyActionAt = Date.now();
        this.closeResidenceDropdown(true);
      } else if (event.key === 'Tab' && this.residenceDropdownOpen) {
        this.residenceDropdownOpen = false;
      }
    },

    init() {
      const user = Alpine.store('app').currentUser;
      if (user) {
        this.inquiryForm.fullName = user.name || '';
        this.inquiryForm.email = user.email || '';
      }

      this._loadTimer = setTimeout(() => {
        this.isLoading = false;
        refreshScrollReveals();
      }, 260);
    },

    destroy() {
      if (this._loadTimer) clearTimeout(this._loadTimer);
    },

    toggleFilterPanel() {
      this.filterPanelOpen = !this.filterPanelOpen;
    },

    triggerFilterLoading() {
      if (this._loadTimer) clearTimeout(this._loadTimer);
      this.isLoading = true;
      this._loadTimer = setTimeout(() => {
        this.isLoading = false;
        refreshScrollReveals();
      }, 180);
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

    get activeFilterCount() {
      let count = 0;
      if (this.selectedType !== 'all') count++;
      if (this.priceFilter !== 'all') count++;
      if (Number(this.minBeds) > 0) count++;
      if (this.savedOnly) count++;
      return count;
    },

    get filteredProperties() {
      const q = this.searchQuery.trim().toLowerCase();
      const savedIds = Alpine.store('app').savedIds;

      const list = this.properties.filter((item) => {
        if (this.savedOnly && !savedIds.includes(item.id)) return false;
        if (this.selectedType !== 'all' && item.filterType !== this.selectedType) return false;
        if (Number(this.minBeds) > 0 && item.bedrooms < Number(this.minBeds)) return false;
        if (this.priceFilter === 'under-5m' && item.price >= 5000000) return false;
        if (this.priceFilter === '5m-7m' && (item.price < 5000000 || item.price > 7000000)) return false;
        if (this.priceFilter === 'above-7m' && item.price <= 7000000) return false;
        if (q) {
          const haystack = `${item.title} ${item.location} ${item.region} ${item.type} ${item.architect}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });

      const sorted = [...list];
      if (this.sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
      else if (this.sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
      else if (this.sortBy === 'area-desc') sorted.sort((a, b) => b.areaSqFt - a.areaSqFt);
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
      if (Object.keys(this.inquiryErrors).length > 0) return;

      this.inquirySubmitting = true;
      setTimeout(() => {
        this.inquirySubmitting = false;
        this.inquirySuccess = true;
        this.inquiryReference = '1OF1-' + Math.floor(100000 + Math.random() * 900000);
        Alpine.store('app').notify('Inspection request received.');
      }, 280);
    }
  }));

  /**
   * 2. PROPERTY DETAILS PAGE COMPONENT
   */
  Alpine.data('propertyDetailsPage', () => ({
    properties: PROPERTIES,
    advisorMedia: AUTH_MEDIA.advisorTour,
    property: PROPERTIES[0],
    isLoading: true,
    stageImageLoaded: false,
    activeImageIndex: 0,
    lightboxOpen: false,
    activeTab: 'overview',
    _loadTimer: null,
    _keyHandler: null,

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
      const params = new URLSearchParams(window.location.search);
      const requestedId = params.get('id');
      if (requestedId) {
        const match = this.properties.find((p) => p.id === requestedId);
        if (match) this.property = match;
      }

      this.prefillContactForm();

      const d = new Date();
      d.setDate(d.getDate() + 3);
      this.contactForm.preferredDate = d.toISOString().split('T')[0];

      this._loadTimer = setTimeout(() => {
        this.isLoading = false;
        this.syncStageImageLoaded();
        refreshScrollReveals();
      }, 240);

      this._keyHandler = (e) => {
        if (!this.lightboxOpen) return;
        if (e.key === 'Escape') this.closeLightbox();
        else if (e.key === 'ArrowRight') this.nextImage();
        else if (e.key === 'ArrowLeft') this.prevImage();
      };
      window.addEventListener('keydown', this._keyHandler);
    },

    syncStageImageLoaded() {
      this.$nextTick(() => {
        const img = this.$refs.stageImg;
        if (img && img.complete && img.naturalWidth > 0) {
          this.stageImageLoaded = true;
        }
      });
    },

    destroy() {
      if (this._loadTimer) clearTimeout(this._loadTimer);
      if (this._keyHandler) window.removeEventListener('keydown', this._keyHandler);
    },

    prefillContactForm() {
      const user = Alpine.store('app').currentUser;
      if (user) {
        this.contactForm.name = user.name || '';
        this.contactForm.email = user.email || '';
        this.contactForm.phone = user.phone || '';
      }
      if (this.property) {
        this.contactForm.message = `Viewing request for ${this.property.title}.`;
      }
    },

    selectProperty(id) {
      const found = this.properties.find((p) => p.id === id);
      if (!found || (this.property && this.property.id === id)) return;

      if (this._loadTimer) clearTimeout(this._loadTimer);
      this.isLoading = true;
      this.stageImageLoaded = false;
      this.bookingConfirmed = false;
      this.contactErrors = {};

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
        this.syncStageImageLoaded();
        refreshScrollReveals();
      }, 220);
    },

    get currentGalleryImage() {
      if (!this.property || !this.property.gallery?.length) {
        return { src: '', caption: '', isMotion: false };
      }
      return this.property.gallery[this.activeImageIndex] || this.property.gallery[0];
    },

    setActiveImage(index) {
      if (index >= 0 && index < this.property.gallery.length && index !== this.activeImageIndex) {
        this.stageImageLoaded = false;
        this.activeImageIndex = index;
        this.syncStageImageLoaded();
      }
    },

    nextImage() {
      this.stageImageLoaded = false;
      this.activeImageIndex = (this.activeImageIndex + 1) % this.property.gallery.length;
      this.syncStageImageLoaded();
    },

    prevImage() {
      this.stageImageLoaded = false;
      this.activeImageIndex =
        (this.activeImageIndex - 1 + this.property.gallery.length) % this.property.gallery.length;
      this.syncStageImageLoaded();
    },

    openLightbox(index) {
      if (typeof index === 'number') this.activeImageIndex = index;
      this.lightboxOpen = true;
    },

    closeLightbox() {
      this.lightboxOpen = false;
    },

    get relatedProperties() {
      if (!this.property) return [];
      return this.properties.filter((p) => p.id !== this.property.id).slice(0, 3);
    },

    get bookingLoginUrl() {
      const id = this.property ? this.property.id : 'solstice-pavilion';
      return `./login.html?redirect=property-details&id=${encodeURIComponent(id)}`;
    },

    validateContactField(field) {
      const errors = { ...this.contactErrors };
      if (field === 'name') {
        if (!this.contactForm.name || this.contactForm.name.trim().length < 2) {
          errors.name = 'Enter your name.';
        } else delete errors.name;
      }
      if (field === 'email') {
        if (!isValidEmail(this.contactForm.email)) {
          errors.email = 'Enter a valid email.';
        } else delete errors.email;
      }
      if (field === 'phone') {
        if (!this.contactForm.phone || !isValidPhone(this.contactForm.phone)) {
          errors.phone = 'Enter a phone number.';
        } else delete errors.phone;
      }
      if (field === 'message') {
        if (!this.contactForm.message || this.contactForm.message.trim().length < 5) {
          errors.message = 'Add a brief note.';
        } else delete errors.message;
      }
      this.contactErrors = errors;
    },

    submitAgentContact() {
      if (!Alpine.store('app').currentUser) {
        window.location.href = this.bookingLoginUrl;
        return;
      }

      ['name', 'email', 'phone', 'message'].forEach((f) => this.validateContactField(f));
      if (!this.contactForm.preferredDate) {
        this.contactErrors.preferredDate = 'Select a date.';
      } else delete this.contactErrors.preferredDate;

      if (Object.keys(this.contactErrors).length > 0) return;

      this.isSubmitting = true;
      setTimeout(() => {
        this.isSubmitting = false;
        this.bookingConfirmed = true;
        this.bookingReference = 'PV-' + Math.floor(100000 + Math.random() * 900000);

        const saved = safeReadStorage(STORAGE_KEYS.INQUIRIES, []);
        saved.unshift({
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
        safeWriteStorage(STORAGE_KEYS.INQUIRIES, saved);
        Alpine.store('app').notify(`Viewing confirmed with ${this.property.agent.name}.`);
      }, 280);
    }
  }));

  /**
   * 3. LOGIN PAGE COMPONENT
   */
  Alpine.data('loginPage', () => ({
    panelImage: AUTH_MEDIA.loginPanel,
    email: '',
    password: '',
    rememberMe: true,
    showPassword: false,
    touched: { email: false, password: false },
    errors: { email: '', password: '' },
    isSubmitting: false,
    loginSuccess: false,
    returnUrl: './index.html#residences',
    returnLabel: 'Explore Residences',

    resetModalOpen: false,
    resetEmail: '',
    resetError: '',
    resetSent: false,

    init() {
      const params = new URLSearchParams(window.location.search);
      const redirect = params.get('redirect');
      const id = params.get('id');
      if (redirect === 'property-details') {
        this.returnUrl = id
          ? `./property-details.html?id=${encodeURIComponent(id)}#agent-advisory`
          : './property-details.html#agent-advisory';
        this.returnLabel = 'Continue to Viewing';
      }
    },

    validateField(field) {
      this.touched[field] = true;
      if (field === 'email') {
        if (!this.email.trim()) this.errors.email = 'Email is required.';
        else if (!isValidEmail(this.email)) this.errors.email = 'Enter a valid email.';
        else this.errors.email = '';
      }
      if (field === 'password') {
        if (!this.password) this.errors.password = 'Password is required.';
        else if (this.password.length < 8) this.errors.password = 'Min. 8 characters.';
        else this.errors.password = '';
      }
    },

    fillDemoCredentials() {
      this.email = 'client@1of1property.com';
      this.password = 'Architecture2026!';
      this.errors = { email: '', password: '' };
      this.touched = { email: true, password: true };
      Alpine.store('app').notify('Demo credentials filled.');
    },

    submitLogin() {
      this.validateField('email');
      this.validateField('password');
      if (this.errors.email || this.errors.password) return;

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
          role: 'Member',
          loggedInAt: new Date().toISOString()
        });
        Alpine.store('app').notify('Signed in to 1 OF 1 PROPERTY.');
      }, 280);
    },

    submitPasswordReset() {
      this.resetError = '';
      if (!isValidEmail(this.resetEmail)) {
        this.resetError = 'Enter a valid email.';
        return;
      }
      this.resetSent = true;
    }
  }));

  /**
   * 4. REGISTRATION PAGE COMPONENT
   */
  Alpine.data('registerPage', () => ({
    panelImage: AUTH_MEDIA.registerPanel,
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
      const next = { ...this.errors };

      if (field === 'fullName') {
        if (!this.fullName.trim()) next.fullName = 'Full name is required.';
        else if (this.fullName.trim().length < 2) next.fullName = 'Enter at least 2 characters.';
        else delete next.fullName;
      }
      if (field === 'email') {
        if (!this.email.trim()) next.email = 'Email is required.';
        else if (!isValidEmail(this.email)) next.email = 'Enter a valid email.';
        else delete next.email;
      }
      if (field === 'phone') {
        if (this.phone.trim() && !isValidPhone(this.phone)) next.phone = 'Enter a valid phone.';
        else delete next.phone;
      }
      if (field === 'password') {
        if (!this.password) next.password = 'Password is required.';
        else if (this.password.length < 8) next.password = 'Min. 8 characters.';
        else if (!/[A-Z]/.test(this.password) || !/[0-9]/.test(this.password)) {
          next.password = 'Use 1 uppercase & 1 number.';
        } else delete next.password;

        if (this.touched.confirmPassword) {
          if (this.confirmPassword !== this.password) next.confirmPassword = 'Passwords must match.';
          else delete next.confirmPassword;
        }
      }
      if (field === 'confirmPassword') {
        if (!this.confirmPassword) next.confirmPassword = 'Confirm your password.';
        else if (this.confirmPassword !== this.password) next.confirmPassword = 'Passwords must match.';
        else delete next.confirmPassword;
      }
      if (field === 'acceptTerms') {
        if (!this.acceptTerms) next.acceptTerms = 'Please accept the terms.';
        else delete next.acceptTerms;
      }

      this.errors = next;
    },

    get passwordStrength() {
      const pwd = this.password || '';
      if (!pwd) return { score: 0, label: 'Min. 8 chars · A-Z · 0-9', colorClass: 'bg-border-subtle' };
      let score = 0;
      if (pwd.length >= 8) score++;
      if (/[A-Z]/.test(pwd)) score++;
      if (/[0-9]/.test(pwd)) score++;
      if (/[^A-Za-z0-9]/.test(pwd) || pwd.length >= 12) score++;

      const labels = ['Too Short', 'Weak', 'Fair', 'Good', 'Strong'];
      const colors = ['bg-badge-crimson', 'bg-badge-crimson', 'bg-amber-500', 'bg-brand-blue', 'bg-sage'];
      return { score, label: labels[score], colorClass: colors[score] };
    },

    submitRegistration() {
      ['fullName', 'email', 'phone', 'password', 'confirmPassword', 'acceptTerms'].forEach((f) =>
        this.validateField(f)
      );
      if (Object.keys(this.errors).length > 0) return;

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
        Alpine.store('app').notify(`Welcome, ${this.fullName.trim()}.`);
      }, 280);
    }
  }));

  // Expose Alpine once and start
  window.Alpine = Alpine;
  Alpine.start();

  // Scroll reveals & clean listener disposal
  const onKeyDown = (e) => {
    if (e.key === 'Escape' && Alpine.store('app')?.navMenuOpen) {
      Alpine.store('app').closeNavMenu();
    }
  };

  function onReady() {
    initScrollObserver();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(
      'pagehide',
      () => {
        if (scrollObserver) scrollObserver.disconnect();
        window.removeEventListener('keydown', onKeyDown);
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }
}
