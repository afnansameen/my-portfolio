/**
 * Afnan Sameen Portfolio - Core Interactions Engine
 * 1. Mobile Menu Toggle
 * 2. Detailed Project Modals (Open/Close)
 * 3. Timeline Category Filter
 * 4. Progress Bar Animation
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. MOBILE MENU TOGGLE
    // ==========================================================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('mobile-active');
            
            // Toggle hamburger icon animation/state change if needed
            const icon = mobileMenuBtn.querySelector('i');
            if(icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Close menu automatically when clicking any layout navigation item
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('mobile-active');
                const icon = mobileMenuBtn.querySelector('i');
                if(icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            });
        });
    }

    // ==========================================================================
    // 2. DETAILED PROJECT MODALS (OPEN/CLOSE)
    // ==========================================================================
    const modalTriggers = document.querySelectorAll('.modal-trigger');
    const modalCloseButtons = document.querySelectorAll('.modal-close-btn');
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    // Open Modal Functionality
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetModalId = trigger.getAttribute('data-target');
            const targetModal = document.getElementById(targetModalId);
            
            if (targetModal) {
                targetModal.classList.add('active');
                // Lock global body scroll behind the open overlay panel
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close Modal via Button Click
    modalCloseButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.project-modal');
            closeModal(modal);
        });
    });

    // Close Modal via Backdrop Overlay Click
    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', () => {
            const modal = overlay.closest('.project-modal');
            closeModal(modal);
        });
    });

    // Global Close Helper
    function closeModal(modalObject) {
        if (modalObject) {
            modalObject.classList.remove('active');
            // Re-enable document page scrolling safely
            document.body.style.overflow = '';
        }
    }

    // Close Modals on pressing Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.project-modal.active');
            if (activeModal) closeModal(activeModal);
        }
    });

    // ==========================================================================
    // 3. TIMELINE CATEGORY FILTER
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const timelineItems = document.querySelectorAll('.timeline-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update selected indicator active state class configurations
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const selectedFilter = button.getAttribute('data-filter');

            timelineItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (selectedFilter === 'all' || itemCategory === selectedFilter) {
                    item.style.display = 'grid'; // Matches your timeline structure layout
                    // Optional: add a tiny fade-in effect via structural animation
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                }
            });
        });
    });

    // ==========================================================================
    // 4. AUTOMATED TECHNICAL PROGRESS TRACKS INITIALIZER
    // ==========================================================================
    // Parses data-progress elements to fix the visual placeholder rendering errors
    const progressLines = document.querySelectorAll('.skill-fill-progress');
    const metricTextPercentage = document.querySelectorAll('.skill-item-bar .skill-percentage-value');

    progressLines.forEach(line => {
        const measuredProgressValue = line.getAttribute('data-progress');
        if (measuredProgressValue) {
            line.style.width = measuredProgressValue;
        }
    });

    // Re-inject data metrics directly into your professional attribute bars (which say 0% in your raw HTML template layout structure)
    metricTextPercentage.forEach(textMetric => {
        const parentComponentLine = textMetric.closest('.skill-item-bar').querySelector('.skill-fill-progress');
        if (parentComponentLine) {
            const extractedTargetMetric = parentComponentLine.getAttribute('data-progress');
            textMetric.textContent = extractedTargetMetric;
        }
    });
});
// =========================================
// CERTIFICATE LIGHTBOX
// =========================================

const certButtons = document.querySelectorAll('.cert-trigger');
const certModal = document.getElementById('certificate-lightbox');
const certImage = document.getElementById('lightbox-img');
const certClose = document.querySelector('.cert-modal-close');
const certOverlay = document.querySelector('.cert-modal-overlay');

const certificates = {
    "cert-google-ai": "google-ai-certificate.jpg",
    "cert-bitcode": "bitcode-certificate.jpg",
    "cert-agile": "agile-certificate.jpg",
    "cert-rice-leaf": "riceleaf-award.jpg"
};

certButtons.forEach(button => {
    button.addEventListener('click', () => {

        const certId = button.getAttribute('data-cert');

        certImage.src = certificates[certId];

        certModal.style.display = "flex";
        document.body.style.overflow = "hidden";
    });
});

function closeCertificateModal() {
    certModal.style.display = "none";
    document.body.style.overflow = "";
}

certClose.addEventListener('click', closeCertificateModal);
certOverlay.addEventListener('click', closeCertificateModal);