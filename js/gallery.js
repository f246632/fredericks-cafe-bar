/**
 * Fredericks - Café & Bar
 * Gallery & Lightbox functionality
 */

// ============================================
// Gallery Images Configuration
// ============================================
const galleryImages = [
    {
        thumb: 'images/thumbnails/hero-1.jpg',
        full: 'images/optimized/hero-1.jpg',
        alt: 'Fredericks Exterior at Night'
    },
    {
        thumb: 'images/thumbnails/gallery-1.jpg',
        full: 'images/optimized/gallery-1.jpg',
        alt: 'Bar Interior'
    },
    {
        thumb: 'images/thumbnails/gallery-2.jpg',
        full: 'images/optimized/gallery-2.jpg',
        alt: 'Cozy Seating Area'
    },
    {
        thumb: 'images/thumbnails/interior-1.jpg',
        full: 'images/optimized/interior-1.jpg',
        alt: 'Main Bar Area'
    },
    {
        thumb: 'images/thumbnails/interior-2.jpg',
        full: 'images/optimized/interior-2.jpg',
        alt: 'Vintage Decor'
    },
    {
        thumb: 'images/thumbnails/interior-3.jpg',
        full: 'images/optimized/interior-3.jpg',
        alt: 'Dining Area'
    },
    {
        thumb: 'images/thumbnails/interior-4.jpg',
        full: 'images/optimized/interior-4.jpg',
        alt: 'Bar Counter'
    },
    {
        thumb: 'images/thumbnails/ambiance-1.jpg',
        full: 'images/optimized/ambiance-1.jpg',
        alt: 'Evening Atmosphere'
    },
    {
        thumb: 'images/thumbnails/ambiance-2.jpg',
        full: 'images/optimized/ambiance-2.jpg',
        alt: 'Welcoming Ambiance'
    }
];

// ============================================
// Initialize Gallery
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initGallery();
    initLightbox();
    initKeyboardNavigation();
});

// ============================================
// Gallery Functionality
// ============================================
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            openLightbox(index);
        });

        // Add keyboard accessibility
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `View ${galleryImages[index].alt} in lightbox`);

        item.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });
    });
}

// ============================================
// Lightbox Functionality
// ============================================
let currentImageIndex = 0;

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');

    if (!lightbox) return;

    // Close lightbox
    closeBtn.addEventListener('click', closeLightbox);

    // Click outside image to close
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Navigation buttons
    prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        showPreviousImage();
    });

    nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        showNextImage();
    });

    // Prevent image click from closing lightbox
    lightboxImage.addEventListener('click', function(e) {
        e.stopPropagation();
    });
}

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');

    currentImageIndex = index;

    // Set image
    lightboxImage.src = galleryImages[index].full;
    lightboxImage.alt = galleryImages[index].alt;

    // Show lightbox
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Preload adjacent images for smooth navigation
    preloadAdjacentImages(index);

    // Focus management for accessibility
    lightbox.focus();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');

    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showPreviousImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const lightboxImage = document.getElementById('lightbox-image');

    // Add fade effect
    lightboxImage.style.opacity = '0';

    setTimeout(() => {
        lightboxImage.src = galleryImages[currentImageIndex].full;
        lightboxImage.alt = galleryImages[currentImageIndex].alt;
        lightboxImage.style.opacity = '1';
    }, 150);

    // Preload adjacent images
    preloadAdjacentImages(currentImageIndex);
}

function preloadAdjacentImages(index) {
    const prevIndex = (index - 1 + galleryImages.length) % galleryImages.length;
    const nextIndex = (index + 1) % galleryImages.length;

    // Preload previous image
    const imgPrev = new Image();
    imgPrev.src = galleryImages[prevIndex].full;

    // Preload next image
    const imgNext = new Image();
    imgNext.src = galleryImages[nextIndex].full;
}

// ============================================
// Keyboard Navigation
// ============================================
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        const lightbox = document.getElementById('lightbox');

        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                showPreviousImage();
                break;
            case 'ArrowRight':
                e.preventDefault();
                showNextImage();
                break;
        }
    });
}

// ============================================
// Touch/Swipe Support for Mobile
// ============================================
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');

    if (!lightbox) return;

    lightbox.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped left - show next image
            showNextImage();
        } else {
            // Swiped right - show previous image
            showPreviousImage();
        }
    }
}

// ============================================
// Gallery Grid Animation
// ============================================
function animateGalleryOnScroll() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50); // Stagger animation

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Initialize gallery animations
document.addEventListener('DOMContentLoaded', animateGalleryOnScroll);

// ============================================
// Gallery Image Lazy Loading
// ============================================
function lazyLoadGalleryImages() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target.querySelector('img');
                    if (img && img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(entry.target);
                    }
                }
            });
        });

        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => imageObserver.observe(item));
    }
}

// ============================================
// Export functions for external use
// ============================================
window.galleryFunctions = {
    openLightbox,
    closeLightbox,
    showNextImage,
    showPreviousImage
};