// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize all website functionality
function initializeWebsite() {
    setupNavbar();
    setupSmoothScrolling();
    setupFormValidation();
    setupModals();
    setupAnimations();
    setupNewsletterForm();
    setupPasswordToggle();
    setupCarousel();
}

// Navbar functionality
function setupNavbar() {
    const navbar = document.querySelector('.navbar');
    
    // Handle scroll effects
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu close on link click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form validation setup
function setupFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            if (form.checkValidity()) {
                handleFormSubmission(form);
            }
            
            form.classList.add('was-validated');
        });
    });
    
    // Password confirmation validation
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        const password = document.getElementById('registerPassword');
        const confirmPassword = document.getElementById('confirmPassword');
        
        confirmPassword.addEventListener('input', function() {
            if (password.value !== confirmPassword.value) {
                confirmPassword.setCustomValidity('Passwords do not match');
            } else {
                confirmPassword.setCustomValidity('');
            }
        });
    }
}

// Handle form submissions
function handleFormSubmission(form) {
    const formId = form.getAttribute('id');
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Show loading state
    if (submitButton) {
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            // Handle different form types
            switch (formId) {
                case 'feedbackForm':
                    showSuccessModal('Your message has been sent successfully! We\'ll get back to you within 24 hours.');
                    form.reset();
                    form.classList.remove('was-validated');
                    break;
                    
                case 'loginForm':
                    showSuccessModal('Login successful! Welcome back to AutoMotive Pro.');
                    setTimeout(() => {
                        // Redirect to dashboard or home page
                        window.location.href = 'index.html';
                    }, 2000);
                    break;
                    
                case 'registerForm':
                    showSuccessModal('Registration successful! Welcome to AutoMotive Pro. You can now log in with your credentials.');
                    setTimeout(() => {
                        // Switch to login tab
                        const loginTab = document.getElementById('login-tab');
                        if (loginTab) {
                            loginTab.click();
                        }
                    }, 2000);
                    break;
                    
                case 'newsletterForm':
                    showSuccessModal('Thank you for subscribing to our newsletter! You\'ll receive automotive tips and special offers.');
                    form.reset();
                    break;
                    
                default:
                    showSuccessModal('Form submitted successfully!');
                    form.reset();
                    form.classList.remove('was-validated');
            }
        }, 1500);
    }
}

// Newsletter form setup
function setupNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = this.querySelector('input[type="text"]');
            const emailInput = this.querySelector('input[type="email"]');
            
            if (nameInput.value && emailInput.value && emailInput.validity.valid) {
                handleFormSubmission(this);
            } else {
                // Show validation errors
                nameInput.classList.add('is-invalid');
                emailInput.classList.add('is-invalid');
                
                setTimeout(() => {
                    nameInput.classList.remove('is-invalid');
                    emailInput.classList.remove('is-invalid');
                }, 3000);
            }
        });
    }
}

// Password toggle functionality
function setupPasswordToggle() {
    // Global function for password toggle
    window.togglePassword = function(fieldId) {
        const field = document.getElementById(fieldId);
        const toggle = field.parentElement.querySelector('.password-toggle i');
        
        if (field.type === 'password') {
            field.type = 'text';
            toggle.classList.remove('fa-eye');
            toggle.classList.add('fa-eye-slash');
        } else {
            field.type = 'password';
            toggle.classList.remove('fa-eye-slash');
            toggle.classList.add('fa-eye');
        }
    };
}

// Modal functionality
function setupModals() {
    // Success modal
    const successModal = new bootstrap.Modal(document.getElementById('successModal'), {
        keyboard: false
    });
    
    window.showSuccessModal = function(message) {
        const messageElement = document.getElementById('successMessage');
        if (messageElement) {
            messageElement.textContent = message;
        }
        successModal.show();
    };
}

// Animation setup
function setupAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add animation classes based on element position
                if (element.classList.contains('service-card') || 
                    element.classList.contains('service-card-detailed')) {
                    element.style.animationDelay = `${Math.random() * 0.3}s`;
                    element.classList.add('fade-in');
                }
                
                if (element.classList.contains('feature-item')) {
                    element.classList.add('slide-in-left');
                }
                
                if (element.classList.contains('testimonial-card')) {
                    element.classList.add('fade-in');
                }
                
                if (element.classList.contains('contact-info-card')) {
                    element.style.animationDelay = `${Math.random() * 0.2}s`;
                    element.classList.add('slide-in-right');
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(`
        .service-card,
        .service-card-detailed,
        .feature-item,
        .testimonial-card,
        .contact-info-card
    `);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Carousel setup
function setupCarousel() {
    const carousel = document.getElementById('testimonialCarousel');
    
    if (carousel) {
        // Auto-advance carousel
        const carouselInstance = new bootstrap.Carousel(carousel, {
            interval: 5000,
            wrap: true
        });
        
        // Pause on hover
        carousel.addEventListener('mouseenter', () => {
            carouselInstance.pause();
        });
        
        carousel.addEventListener('mouseleave', () => {
            carouselInstance.cycle();
        });
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // Could send to error tracking service in production
});

// Service Worker registration (for future PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Register service worker when implemented
        console.log('Service Worker support detected');
    });
}

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// Contact form specific functionality
document.addEventListener('DOMContentLoaded', function() {
    const feedbackForm = document.getElementById('feedbackForm');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    // Enhanced form validation
    if (feedbackForm) {
        const subjectSelect = document.getElementById('feedbackSubject');
        const messageTextarea = document.getElementById('feedbackMessage');
        
        subjectSelect.addEventListener('change', function() {
            if (this.value === 'quote') {
                messageTextarea.placeholder = 'Please describe the service you need and your vehicle details...';
            } else if (this.value === 'service') {
                messageTextarea.placeholder = 'Please let us know your preferred date and time, and describe your service needs...';
            } else {
                messageTextarea.placeholder = 'Tell us how we can help you...';
            }
        });
    }
    
    // Login form remember me functionality
    if (loginForm) {
        const rememberMe = document.getElementById('rememberMe');
        const emailInput = document.getElementById('loginEmail');
        
        // Load saved email if available
        const savedEmail = localStorage.getItem('rememberedEmail');
        if (savedEmail) {
            emailInput.value = savedEmail;
            rememberMe.checked = true;
        }
        
        // Save email when form is submitted and remember me is checked
        loginForm.addEventListener('submit', function() {
            if (rememberMe.checked) {
                localStorage.setItem('rememberedEmail', emailInput.value);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
        });
    }
    
    // Register form password strength indicator
    if (registerForm) {
        const passwordInput = document.getElementById('registerPassword');
        
        passwordInput.addEventListener('input', function() {
            const strength = checkPasswordStrength(this.value);
            updatePasswordStrength(strength);
        });
    }
});

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    return strength;
}

function updatePasswordStrength(strength) {
    // This could be enhanced with a visual indicator
    const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const strengthColors = ['#ff4444', '#ff8800', '#ffbb00', '#88bb00', '#00bb44'];
    
    console.log('Password strength:', strengthLabels[strength - 1] || 'Very Weak');
}

// Keyboard navigation improvements
document.addEventListener('keydown', function(e) {
    // Close modals with Escape key
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal.show');
        openModals.forEach(modal => {
            const modalInstance = bootstrap.Modal.getInstance(modal);
            if (modalInstance) {
                modalInstance.hide();
            }
        });
    }
    
    // Skip to content functionality
    if (e.key === 'Tab' && e.target === document.body) {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.position = 'absolute';
        skipLink.style.top = '10px';
        skipLink.style.left = '10px';
        skipLink.style.zIndex = '9999';
        skipLink.style.background = 'var(--accent-color)';
        skipLink.style.color = 'white';
        skipLink.style.padding = '10px';
        skipLink.style.textDecoration = 'none';
        skipLink.style.borderRadius = '5px';
        
        document.body.appendChild(skipLink);
        skipLink.focus();
        
        skipLink.addEventListener('blur', () => {
            skipLink.remove();
        });
    }
});

// Analytics and tracking (placeholder for future implementation)
function trackEvent(action, category, label) {
    // Google Analytics or other tracking service integration
    console.log('Event tracked:', { action, category, label });
}

// Track form submissions
document.addEventListener('submit', function(e) {
    const form = e.target;
    const formId = form.getAttribute('id');
    
    if (formId) {
        trackEvent('form_submit', 'engagement', formId);
    }
});

// Track button clicks
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn')) {
        const buttonText = e.target.textContent.trim();
        trackEvent('button_click', 'engagement', buttonText);
    }
});

// Lazy loading for images (if needed in future)
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Theme toggle functionality (for future dark/light mode)
function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('light-theme');
            
            const isLight = document.body.classList.contains('light-theme');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
        }
    }
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    setupLazyLoading();
    setupThemeToggle();
});