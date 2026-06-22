document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. MOBILE BURGER MENU TOGGLE
       ========================================================================== */
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        menuBtn.classList.toggle('open');
        navMenu.classList.toggle('open');
    };

    const closeMenu = () => {
        menuBtn.classList.remove('open');
        navMenu.classList.remove('open');
    };

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', toggleMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
        
        // Active Class Navigation Switch
        link.addEventListener('click', function() {
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });

    /* ==========================================================================
       2. CONTACT FORM SUBMISSION & SUCCESS TOAST
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');
    const successToast = document.getElementById('success-toast');

    if (contactForm && submitBtn && successToast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Disable submit button and add loading text
            submitBtn.disabled = true;
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'SENDING...';

            // Simulate form submission delay
            setTimeout(() => {
                // Show Success Toast
                successToast.classList.add('show');

                // Reset form fields
                contactForm.reset();

                // Restore Submit Button
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;

                // Hide Toast after 3 seconds
                setTimeout(() => {
                    successToast.classList.remove('show');
                }, 3000);

            }, 1000);
        });
    }

    /* ==========================================================================
       3. SIMULATED MAP INTERACTION (ZOOM CONTROLS)
       ========================================================================== */
    const zoomInBtn = document.querySelector('.map-control-btn[aria-label="Zoom In"]');
    const zoomOutBtn = document.querySelector('.map-control-btn[aria-label="Zoom Out"]');
    const mapSvg = document.querySelector('.map-svg-grid');

    let currentZoom = 1;

    if (zoomInBtn && zoomOutBtn && mapSvg) {
        zoomInBtn.addEventListener('click', () => {
            if (currentZoom < 1.8) {
                currentZoom += 0.15;
                mapSvg.style.transform = `scale(${currentZoom})`;
                mapSvg.style.transition = 'transform 0.3s ease';
            }
        });

        zoomOutBtn.addEventListener('click', () => {
            if (currentZoom > 0.8) {
                currentZoom -= 0.15;
                mapSvg.style.transform = `scale(${currentZoom})`;
                mapSvg.style.transition = 'transform 0.3s ease';
            }
        });
    }
});
