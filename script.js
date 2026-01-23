// SOLIHA STITCHES - Professional Interaction Layer
// Advanced Micro-animations & UX Refinement

// ============= MAGNETIC BUTTONS ============= 
class MagneticButton {
    constructor(el) {
        this.el = el;
        this.text = el.querySelector('span') || el;
        this.bounds = el.getBoundingClientRect();
        this.isHovering = false;
        this.init();
    }

    init() {
        this.el.addEventListener('mouseenter', () => this.isHovering = true);
        this.el.addEventListener('mouseleave', () => {
            this.isHovering = false;
            this.reset();
        });
        window.addEventListener('mousemove', (e) => this.move(e));
        window.addEventListener('resize', () => this.bounds = this.el.getBoundingClientRect());
    }

    move(e) {
        if (!this.isHovering) return;

        const { clientX, clientY } = e;
        const x = clientX - (this.bounds.left + this.bounds.width / 2);
        const y = clientY - (this.bounds.top + this.bounds.height / 2);

        // Move the button container slightly
        gsap.to(this.el, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.6,
            ease: "power2.out"
        });

        // Move the text/icon inside faster (parallax)
        gsap.to(this.text, {
            x: x * 0.1,
            y: y * 0.1,
            duration: 0.6,
            ease: "power2.out"
        });
    }

    reset() {
        gsap.to([this.el, this.text], {
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.3)"
        });
    }
}

// ============= TRANSLATION ENGINE ============= 
class TranslationEngine {
    constructor() {
        this.langBtns = document.querySelectorAll('.lang-btn');
        this.toggle = document.getElementById('lang-toggle');
        this.translations = {
            en: {
                home: "Home", services: "Services", about: "About", gallery: "Gallery", contact: "Contact",
                explore: "Explore Collection", booking: "Book a Consultation",
                hayaTitle: "Elegance is an Act of Worship"
            },
            ar: {
                home: "الرئيسية", services: "خدماتنا", about: "من نحن", gallery: "المعرض", contact: "اتصل بنا",
                explore: "تصفح المجموعة", booking: "احجز استشارة",
                hayaTitle: "الأناقة هي عمل من أعمال العبادة"
            }
        };
        this.currentLang = localStorage.getItem('soliha-lang') || 'en';
        this.init();
    }

    init() {
        if (this.langBtns.length > 0) {
            this.langBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const lang = btn.dataset.lang;
                    this.switchLang(lang);
                });
            });
        }

        if (this.toggle) {
            this.toggle.addEventListener('click', () => {
                const newLang = this.currentLang === 'en' ? 'ar' : 'en';
                this.switchLang(newLang);
                if (this.toggle.innerText.includes('|')) {
                    this.toggle.innerText = newLang === 'en' ? 'EN | AR' : 'AR | EN';
                }
            });
        }

        this.switchLang(this.currentLang);
    }

    switchLang(lang) {
        this.currentLang = lang;
        localStorage.setItem('soliha-lang', lang);

        // Toggle Active Class
        this.langBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));

        // Set Direction & Font
        if (lang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.body.style.direction = 'rtl';
            document.body.style.fontFamily = "'Amiri', serif";
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.body.style.direction = 'ltr';
            document.body.style.fontFamily = "var(--font-sans)";
        }
        document.documentElement.setAttribute('lang', lang);

        this.updateUI(lang);
    }

    updateUI(lang) {
        const elements = document.querySelectorAll('[data-t]');
        elements.forEach(el => {
            const key = el.dataset.t;
            if (this.translations[lang] && this.translations[lang][key]) {
                el.innerText = this.translations[lang][key];
            }
        });
    }
}

// ============= GALLERY FILTER SYSTEM (STATIC) =============
class GalleryFilter {
    constructor() {
        this.container = document.querySelector('.lookbook-grid');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.searchInput = document.getElementById('gallery-search');
        this.emptyState = document.getElementById('gallery-empty-state');

        if (!this.container) return;

        // Store original items
        this.items = Array.from(document.querySelectorAll('.gallery-item'));
        this.visibleCount = 12; // Initial load count
        this.filteredItems = [...this.items]; // Currently active set

        this.createLoadMoreBtn();
        this.init();
    }

    createLoadMoreBtn() {
        this.loadMoreBtn = document.createElement('button');
        this.loadMoreBtn.className = 'btn btn-secondary';
        this.loadMoreBtn.innerText = 'Load More Creations';
        this.loadMoreBtn.style.margin = '2rem auto';
        this.loadMoreBtn.style.display = 'block';

        // Append after grid
        this.container.parentNode.insertBefore(this.loadMoreBtn, this.container.nextSibling);

        this.loadMoreBtn.onclick = () => this.loadMore();
    }

    init() {
        this.updateVisibility(); // Initial render

        // Filter Buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filterItems();
            });
        });

        // Search Input
        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.filterItems());
        }
    }

    updateVisibility() {
        // Show only up to visibleCount from filteredItems
        this.items.forEach(item => item.style.display = 'none'); // Hide all first

        const toShow = this.filteredItems.slice(0, this.visibleCount);
        toShow.forEach(item => {
            item.style.display = 'block';
            gsap.to(item, { opacity: 1, scale: 1, duration: 0.4 });
        });

        // Toggle button
        if (this.visibleCount >= this.filteredItems.length) {
            this.loadMoreBtn.style.display = 'none';
        } else {
            this.loadMoreBtn.style.display = 'block';
        }


        setTimeout(() => ScrollTrigger.refresh(), 500);
    }

    reset() {
        if (this.searchInput) this.searchInput.value = '';
        this.filterBtns.forEach(b => b.classList.remove('active'));
        // Set 'All' as active
        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (allBtn) allBtn.classList.add('active');

        this.filterItems();
    }

    loadMore() {
        this.visibleCount += 8;
        this.updateVisibility();
    }

    filterItems() {
        const activeBtn = document.querySelector('.filter-btn.active');
        const category = activeBtn ? activeBtn.dataset.filter : 'all';
        const searchTerm = this.searchInput ? this.searchInput.value.toLowerCase() : '';

        // Update the filtered set
        this.filteredItems = this.items.filter(item => {
            const itemCategory = item.dataset.category;
            const itemTitle = item.dataset.title.toLowerCase();
            const overlayTitle = item.querySelector('h4').innerText.toLowerCase();

            const matchesCategory = category === 'all' || itemCategory === category || (category === 'kids' && itemCategory === 'babies');
            const matchesSearch = itemTitle.includes(searchTerm) || overlayTitle.includes(searchTerm);

            return matchesCategory && matchesSearch;
        });

        // Reset visible count when filter changes (or keep high if you prefer smooth continuous valid)
        // Let's reset to show a clean slate, or mostly full if small list
        this.visibleCount = 12;
        this.updateVisibility();
    }
}

// ============= DYNAMIC PRODUCT LOADING ============= 
class ProductLoader {
    constructor() {
        // Support both main gallery and services page collection grid
        this.container = document.querySelector('.lookbook-grid') || document.querySelector('.collection-grid');
        this.isServicesPage = !!document.querySelector('.collection-grid');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.searchInput = document.getElementById('gallery-search');
        this.baseUrl = window.CONFIG ? window.CONFIG.API_URL : '/api';

        if (!this.container) return;
        this.init();
    }

    async init() {
        // On services page, we might want to load specific subsets or different styling
        await this.loadProducts();
        this.setupFilters();
    }

    async loadProducts(filter = {}) {
        try {
            // SILENT UPGRADE: If content exists, keep it. 
            // If empty, show professional loader.
            // SILENT UPGRADE: If content exists (static gallery), keep it and DON'T overwrite. 
            // Only use loader if container is empty.
            if (this.container.innerHTML.trim() !== '') {
                console.log('Static gallery detected, relying on GalleryFilter.');
                return;
            }

            this.container.innerHTML = `
                <div class="loader-gallery">
                    <div class="loader-spinner"></div>
                    <span>Curating Collection...</span>
                </div>`;

            let url = `${this.baseUrl}/products`;
            const params = new URLSearchParams(filter);
            if (params.toString()) url += `?${params}`;

            const res = await fetch(url);
            const data = await res.json();

            if (data.success && data.data && data.data.length > 0) {
                if (this.isServicesPage) {
                    this.renderCollectionGrid(data.data);
                } else {
                    this.renderProducts(data.data);
                }
            } else {
                console.log('Using static gallery (No dynamic products found)');
                // Keep static content
            }
        } catch (error) {
            console.error('Error fetching products, using static fallback:', error);
            // Keep static content
        }
    }

    renderCollectionGrid(products) {
        if (products.length === 0) {
            this.container.innerHTML = '<p class="empty-state">No creations found in this category.</p>';
            return;
        }

        this.container.innerHTML = products.map((product, index) => {
            const delay = (index % 4) * 0.1;
            return `
                <div class="collection-item reveal" data-delay="${delay}" onclick="productModal.open('${product._id}')">
                    <div class="collection-image">
                        <img src="${product.images[0] || 'assets/placeholder.png'}" alt="${product.name}" 
                             class="img-loading" onload="this.classList.add('img-loaded')">
                        <button class="wishlist-heart" onclick="wishlistManager.toggle('${product._id}', '${product.name.replace(/'/g, "\\'")}', '${product.images[0]}')" data-id="${product._id}" aria-label="Add to Wishlist">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 000-7.78z"></path>
                            </svg>
                        </button>
                    </div>
                    <h3>${product.name}</h3>
                    <p class="product-price" data-price-ngn="${product.price}">${currencyManager.formatPrice(product.price)}</p>
                    <p>${product.description.substring(0, 80)}${product.description.length > 80 ? '...' : ''}</p>
                    <ul class="service-details-list">
                        ${product.tags.slice(0, 4).map(tag => `<li>${tag}</li>`).join('')}
                    </ul>
                    <a href="#" class="btn btn-primary payment-btn" 
                       data-product-id="${product._id}" 
                       data-product-name="${product.name}"
                       data-amount="${product.price}"
                       style="margin: 0 var(--s-24) var(--s-32);">Order Now</a>
                </div>
            `;
        }).join('');

        if (window.refreshReveal) window.refreshReveal();
        if (window.initWhatsAppOrderLinks) window.initWhatsAppOrderLinks();
    }

    renderProducts(products) {
        if (products.length === 0) {
            this.container.innerHTML = '<p class="empty-state">No creations found in this category.</p>';
            return;
        }

        this.container.innerHTML = products.map((product, index) => {
            const delay = (index % 4) * 0.1;
            const isTall = index % 5 === 0; // Create organic masonry feel
            const isWide = index % 7 === 1;

            return `
                <div class="gallery-item ${isTall ? 'tall' : ''} ${isWide ? 'wide' : ''} reveal" 
                     data-category="${product.category}" 
                     data-title="${product.name}" 
                     data-delay="${delay}"
                     onclick="productModal.open('${product._id}')">
                    <img src="${product.images[0] || 'assets/placeholder.png'}" alt="${product.name}">
                    <button class="wishlist-heart" onclick="event.stopPropagation(); wishlistManager.toggle('${product._id}', '${product.name.replace(/'/g, "\\'")}', '${product.images[0]}')" data-id="${product._id}" aria-label="Add to Wishlist">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 000-7.78z"></path>
                        </svg>
                    </button>
                    <div class="gallery-overlay">
                        <h4>${product.name}</h4>
                        <span>${product.category}</span>
                    </div>
                </div>
            `;
        }).join('');

        // Re-run intersection observer for new elements
        if (window.refreshReveal) window.refreshReveal();
    }

    setupFilters() {
        if (this.searchInput) {
            this.searchInput.addEventListener('input', debounce(() => {
                this.loadProducts({ search: this.searchInput.value });
            }, 500));
        }

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const category = btn.dataset.filter;
                this.loadProducts(category === 'all' ? {} : { category });
            });
        });
    }
}

// Utility: Debounce for search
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

// ============= NEWSLETTER SYSTEM ============= 
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const status = document.getElementById('newsletter-status');
    const formspreeUrl = 'https://formspree.io/f/xaqnkbon';

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletter-email').value;
        const submitBtn = form.querySelector('button');

        submitBtn.disabled = true;
        submitBtn.innerText = 'Subscribing...';
        status.innerText = '';

        try {
            const res = await fetch(formspreeUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ email })
            });

            const data = await res.json();

            if (res.ok) {
                status.style.color = '#10b981';
                status.innerText = 'Welcome to the community! Check your email soon.';
                form.reset();
            } else {
                status.style.color = '#f44336';
                status.innerText = data.error || 'Error subscribing. Please try later.';
            }
        } catch (error) {
            status.style.color = '#f44336';
            status.innerText = 'Unable to connect. Please check your connection.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerText = 'Join the Essence';
        }
    });
}

// ============= SCROLL PROGRESS INDICATOR ============= 
function initScrollProgress() {
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.appendChild(progress);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progress.style.width = scrolled + "%";
    });

    // Add progress styles
    const style = document.createElement('style');
    style.textContent = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: var(--accent-gold);
            z-index: 1001;
            transition: width 0.1s ease;
        }
    `;
    document.head.appendChild(style);
}

// ============= CONTACT SYSTEM ============= 
function initContact() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('contact-status');
    const formspreeUrl = 'https://formspree.io/f/xaqnkbon';

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = {
            name: document.getElementById('c-name').value,
            email: document.getElementById('c-email').value,
            subject: document.getElementById('c-subject').value,
            message: document.getElementById('c-message').value
        };

        const submitBtn = form.querySelector('button');
        submitBtn.disabled = true;
        submitBtn.innerText = 'Sending Gracefully...';
        status.innerText = '';

        try {
            const res = await fetch(formspreeUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (res.ok) {
                status.style.color = '#10b981';
                status.innerText = 'Message sent! Alhamdulillah. We will contact you soon.';
                form.reset();
            } else {
                status.style.color = '#f44336';
                status.innerText = data.error || 'Error sending message. Please try WhatsApp.';
            }
        } catch (error) {
            status.style.color = '#f44336';
            status.innerText = 'Connection error. Please try direct contact.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerText = 'Send Message';
        }
    });
}

// ============= INITIALIZATION SYSTEM (V5) ============= 
// All managers and interactions are consolidated here.
function bootExperience() {
    if (typeof gsap !== 'undefined') {
        if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);
    }

    // Core Managers
    window.authModal = new AuthManager();
    window.wishlistManager = new WishlistManager();
    window.orderManager = new OrderManager();
    window.paymentManager = new PaymentManager();

    // Feature Managers
    window.translationEngine = new TranslationEngine();
    window.hayaAI = new HayaAI();
    window.orderHistory = new OrderHistory();
    window.fabricAtelier = new FabricAtelier();
    window.socialProof = new SocialProof();
    window.apprenticeManager = new ApprenticeManager();
    window.measurementAssistant = new MeasurementAssistant();
    window.spiritualAssistant = new SpiritualAssistant();
    window.sunnahBlog = new SunnahBlog();

    // UI Interactions & Parallax
    initPageLoader();
    initializeInteractions();
    initParallax();
}

// Global Startup Hook
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c SOLIHA STITCHES %c Professional Layer Active ',
        'background: #101814; color: #d4af6a; padding: 5px 10px; font-weight: bold; border-radius: 4px 0 0 4px;',
        'background: #d4af6a; color: #101814; padding: 5px 10px; font-weight: bold; border-radius: 0 4px 4px 0;');

    // Dependency check for async loading (if not in head)
    if (typeof gsap === 'undefined') {
        const script = document.createElement('script');
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
        script.onload = () => {
            const stScript = document.createElement('script');
            stScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js";
            stScript.onload = bootExperience;
            document.head.appendChild(stScript);
        };
        document.head.appendChild(script);
    } else {
        bootExperience();
    }
});


// ============= PAGE LOADER ============= 
function initPageLoader() {
    const loader = document.querySelector('.page-loader');

    if (!loader) {
        // initHeroReveal(); // Silent fallback to prevent crash
        return;
    }

    // Faster entry: immediately fade out loader to show content 'at once'
    gsap.to(loader, {
        opacity: 0,
        duration: 0.5,
        delay: 0.2,
        ease: "power2.inOut",
        onComplete: () => {
            loader.style.display = 'none';
            // initHeroReveal(); // Removed as per request
        }
    });
}

// ============= TESTIMONIAL CAROUSEL ============= 
class TestimonialCarousel {
    constructor() {
        this.container = document.querySelector('.testimonial-carousel');
        this.slides = document.querySelectorAll('.testimonial-slide');
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.querySelector('.carousel-prev');
        this.nextBtn = document.querySelector('.carousel-next');

        if (!this.container || this.slides.length === 0) return;

        this.currentIndex = 0;
        this.totalSlides = this.slides.length;
        this.init();
    }

    init() {
        this.prevBtn?.addEventListener('click', () => this.goToSlide(this.currentIndex - 1));
        this.nextBtn?.addEventListener('click', () => this.goToSlide(this.currentIndex + 1));

        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Auto slide
        setInterval(() => this.goToSlide(this.currentIndex + 1), 6000);
    }

    goToSlide(index) {
        if (index < 0) index = this.totalSlides - 1;
        if (index >= this.totalSlides) index = 0;

        this.currentIndex = index;

        // Move carousel
        const offset = -index * 100;
        this.container.style.transform = `translateX(${offset}%)`;

        // Update slides active state
        this.slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });

        // Update dots
        this.dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
}

// ============= WHATSAPP HANDLER ============= 
function initWhatsAppLinks() {
    const whatsappButtons = document.querySelectorAll('[data-whatsapp-template]');
    const phoneNumber = "2349045308990";

    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const template = btn.getAttribute('data-whatsapp-template');
            let message = "";

            if (template === "quote") {
                message = "Assalamu Alaikum! I'm interested in a bespoke design from SOLIHA STITCHES. Could you please guide me on the next steps?";
            } else if (template === "order") {
                const productName = btn.closest('.product-card')?.querySelector('h4')?.innerText || "a product";
                message = `Assalamu Alaikum! I would like to order the ${productName}. Is it currently available?`;
            }

            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        });
    });
}

function initializeInteractions() {
    // Hero Reveal Removed for 'Instant Open' as requested


    // Testimonial Carousel
    new TestimonialCarousel();

    // WhatsApp Links
    initWhatsAppLinks();

    // Gallery Filter (Static)
    new GalleryFilter();

    // Newsletter
    initNewsletter();

    // Contact
    initContact();

    // Custom Refresh for reveal animations
    window.refreshReveal = () => {
        const newRevealItems = document.querySelectorAll('.gallery-item.reveal');
        newRevealItems.forEach(item => {
            gsap.set(item, { opacity: 0, y: 50 });
            observer.observe(item);
        });
    };

    // Magnetic Buttons
    document.querySelectorAll('.btn, .contact-btn, .social-icon').forEach(btn => {
        new MagneticButton(btn);
    });

    // Scroll Progress
    initScrollProgress();

    // Product Modal
    window.productModal = new ProductModal();

    // Scroll Progress
    initScrollProgress();

    // Logo Parallax
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.style.transform = `translateY(${scrolled * 0.1}px)`;
            logo.style.opacity = 1 - (scrolled / 500);
        }
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(faq => faq.classList.remove('active'));
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    // Back to Top functionality
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.style.display = 'flex';
                gsap.to(backToTop, { opacity: 1, duration: 0.3 });
            } else {
                gsap.to(backToTop, { opacity: 0, duration: 0.3, onComplete: () => backToTop.style.display = 'none' });
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Floating Stars Parallax
    window.addEventListener('mousemove', (e) => {
        const stars = document.querySelectorAll('.decoration-star');
        const x = (e.clientX - window.innerWidth / 2) * 0.05;
        const y = (e.clientY - window.innerHeight / 2) * 0.05;

        stars.forEach((star, index) => {
            const factor = (index + 1) * 0.2;
            gsap.to(star, {
                x: x * factor,
                y: y * factor,
                duration: 1,
                ease: "power2.out"
            });
        });
    });
}

// Keep existing basic functions but wrap them effectively

// (Navbar, Mobile Menu, etc. from previous version)
const navbar = document.querySelector('.navbar');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
let lastScroll = 0;

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > lastScroll && currentScroll > 500) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    lastScroll = currentScroll;
});

// ============= MEASUREMENT MODAL ============= 
class MeasurementModal {
    constructor() {
        this.modal = document.getElementById('measurement-modal');
        this.closeBtn = document.querySelector('.modal-close');
        this.submitBtn = document.getElementById('submit-measurements');

        if (!this.modal) return;

        this.closeBtn.addEventListener('click', () => this.close());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });

        if (this.submitBtn) {
            this.submitBtn.addEventListener('click', () => this.submit());
        }
    }

    open() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    async submit() {
        const specs = {
            length: document.getElementById('m-length').value,
            bust: document.getElementById('m-bust').value,
            waist: document.getElementById('m-waist').value,
            hips: document.getElementById('m-hips').value,
            shoulder: document.getElementById('m-shoulder').value
        };

        if (!specs.length || !specs.bust) {
            alert("Please fill in the core measurements!");
            return;
        }

        const message = `Assalamu Alaikum! My custom measurements are:
- Length: ${specs.length}cm
- Bust: ${specs.bust}cm
- Waist: ${specs.waist}cm
- Hips: ${specs.hips}cm
- Shoulder: ${specs.shoulder}cm
Could you please provide a quote for this?`;

        // Log as Lead before redirecting
        try {
            await logLead({
                notes: 'Measurement Request',
                customMeasurements: specs
            });
        } catch (e) { console.error('Lead log failed', e); }

        const phoneNumber = "2349045308990";
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
        this.close();
    }
}

// ============= LEAD TRACKING =============
async function logLead(orderData) {
    const baseUrl = window.CONFIG?.API_URL || '/api';

    // Fallback/Default lead info
    const leadPayload = {
        customer: orderData.customer || {
            name: "WhatsApp Lead",
            email: `lead_${Date.now()}@gmail.com`,
            phone: "0000000000"
        },
        items: orderData.items || [],
        totalAmount: orderData.totalAmount || 0,
        status: 'lead',
        notes: orderData.notes || 'Inquiry from Website',
        customMeasurements: orderData.customMeasurements || {}
    };

    return fetch(`${baseUrl}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload)
    }).then(res => res.json());
}

function initWhatsAppOrderLinks() {
    const btns = document.querySelectorAll('.whatsapp-order-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const pId = btn.dataset.productId;
            const pName = btn.dataset.productName;

            btn.innerText = 'Connecting...';
            btn.disabled = true;

            try {
                await logLead({
                    items: [{ product: pId, productName: pName, quantity: 1, price: 0 }],
                    notes: `Inquiry for ${pName}`
                });
            } catch (err) { console.error('Lead tracking error', err); }

            const message = `Assalamu Alaikum! I'm interested in the "${pName}". Could you please tell me more about it?`;
            const phoneNumber = "2349045308990";
            window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');

            btn.innerText = 'Reserve Now';
            btn.disabled = false;
        });
    });
}

// ============= PRODUCT MODAL =============
class ProductModal {
    constructor() {
        this.modal = document.getElementById('product-detail-modal');

        // Safety check: if modal doesn't exist, don't initialize
        if (!this.modal) {
            console.warn('Product modal not found in DOM. Skipping ProductModal initialization.');
            return;
        }

        this.mainImage = this.modal.querySelector('#modal-image-main img');
        this.imageNav = this.modal.querySelector('#modal-image-nav');
        this.title = this.modal.querySelector('#modal-title');
        this.category = this.modal.querySelector('#modal-category');
        this.price = this.modal.querySelector('#modal-price');
        this.description = this.modal.querySelector('#modal-description');
        this.sizes = this.modal.querySelector('#modal-sizes');
        this.colors = this.modal.querySelector('#modal-colors');

        // New Inputs
        this.sizeInput = this.modal.querySelector('#order-size');
        this.colorInput = this.modal.querySelector('#order-color');

        this.whatsappBtn = this.modal.querySelector('#modal-whatsapp-btn');
        this.wishlistBtn = this.modal.querySelector('#modal-wishlist-btn');

        // Only create cross-sell container if modal body exists
        const modalBody = this.modal.querySelector('.modal-body');
        if (modalBody) {
            this.crossSellContainer = document.createElement('div');
            this.crossSellContainer.className = 'modal-cross-sell';
            modalBody.appendChild(this.crossSellContainer);
        }

        this.currentProduct = null;
    }

    async open(id) {
        try {
            const response = await fetch(`/api/products/${id}`);
            const data = await response.json();

            if (data.success) {
                this.render(data.data);
                this.modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        } catch (error) {
            console.error('Error fetching product details:', error);
        }
    }

    openStatic(element) {
        const title = element.dataset.title;
        const category = element.dataset.category;
        const imgSrc = element.querySelector('img').src;

        const staticProduct = {
            _id: 'static_' + Date.now(), // Fake ID
            name: title,
            category: category,
            price: 0, // Request Quote
            description: "Exclusive bespoke creation from our latest collection. Available for custom order.",
            images: [imgSrc],
            sizes: ['Custom Fit'],
            colors: ['As Shown', 'Custom'],
            isStatic: true
        };

        this.render(staticProduct);
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    render(product) {
        this.currentProduct = product;

        // Basic Info
        this.title.innerText = product.name;
        this.category.innerText = product.category ? product.category.toUpperCase().replace('_', ' ') : 'COLLECTION'; // Handle fabric_hijab -> FABRIC HIJAB
        this.price.innerText = product.price > 0 ? `₦${product.price.toLocaleString()}` : 'Price on Request';
        this.description.innerHTML = product.description.replace(/\n/g, '<br>');

        // Images
        const images = product.images.length > 0 ? product.images : ['assets/placeholder.png'];
        this.mainImage.src = images[0];
        this.mainImage.alt = product.name;

        // Image Navigation
        this.imageNav.innerHTML = images.map((img, i) => `
            <div class="modal-image-dot ${i === 0 ? 'active' : ''}" onclick="productModal.setMainImage('${img}', this)"></div>
        `).join('');

        // Meta
        this.sizes.innerHTML = product.sizes.map(s => `<span class="product-meta-pill">${s}</span>`).join('');
        this.colors.innerHTML = product.colors.map(c => `<span class="product-meta-pill">${c}</span>`).join('');

        // Reset inputs
        if (this.sizeInput) this.sizeInput.value = '';
        if (this.colorInput) this.colorInput.value = '';

        // WhatsApp link logic (Dynamic)
        this.whatsappBtn.onclick = (e) => {
            e.preventDefault();

            const selectedSize = this.sizeInput ? this.sizeInput.value : '';
            const selectedColor = this.colorInput ? this.colorInput.value : '';

            const isStatic = product.isStatic;
            let msgStart = isStatic
                ? `Assalamu Alaikum! I'm interested in the "${product.name}" from your Lookbook (${product.category}).`
                : `Assalamu Alaikum! I'm interested in the "${product.name}" (Category: ${product.category}).`;

            if (selectedSize) msgStart += ` Size: ${selectedSize}.`;
            if (selectedColor) msgStart += ` Color: ${selectedColor}.`;

            // Generate Order ID
            const orderId = orderManager.createOrder(product.name, product.category, selectedSize, selectedColor);

            const message = `${msgStart} [Ref: #${orderId}] Could you tell me more about pricing and availability?`;
            const phone = "2348123456789"; // Replace with actual number

            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

            // Show toast or alert
            const socialProof = document.getElementById('social-proof');
            if (socialProof) {
                const toastMsg = document.getElementById('toast-message');
                toastMsg.innerText = `Order ID Generated: ${orderId}`;
                socialProof.classList.add('active');
                setTimeout(() => socialProof.classList.remove('active'), 4000);
            }

            window.open(url, '_blank');
        };

        // Update button text for static items
        const btnText = this.whatsappBtn.querySelector('span') || this.whatsappBtn;
        if (product.isStatic) {
            btnText.innerText = "Inquire on WhatsApp";
        } else {
            btnText.innerText = "Reserve on WhatsApp";
        }

        // Complete the Look Section
        this.renderCrossSell(product);

        // Wishlist btn state: Disable for static items for now (or support static IDs later)
        if (isStatic) {
            this.wishlistBtn.style.display = 'none';
        } else {
            this.wishlistBtn.style.display = 'flex';
            this.updateWishlistBtnState();
        }
        this.wishlistBtn.onclick = () => {
            wishlistManager.toggle(product._id, product.name, images[0]);
            this.updateWishlistBtnState();
        };
    }

    async renderCrossSell(product) {
        if (product.isStatic) {
            this.crossSellContainer.innerHTML = '';
            return;
        }

        try {
            // Recommendation logic: show items from 'accessories' or 'hijab' category
            const response = await fetch('/api/products?category=hijab');
            const data = await response.json();

            if (data.success && data.data.length > 0) {
                const suggestions = data.data.slice(0, 3);
                this.crossSellContainer.innerHTML = `
                    <div class="cross-sell-header">
                        <h4>Complete the Look</h4>
                        <p>Our stylists recommend these pairings:</p>
                    </div>
                    <div class="cross-sell-grid">
                        ${suggestions.map(s => `
                            <div class="cross-sell-item" onclick="productModal.open('${s._id}')">
                                <img src="${s.images[0]}" alt="${s.name}">
                                <h5>${s.name}</h5>
                                <span>${currencyManager.formatPrice(s.price)}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
            } else {
                this.crossSellContainer.innerHTML = '';
            }
        } catch (e) {
            console.error('Cross-sell fetch failed', e);
            this.crossSellContainer.innerHTML = '';
        }
    }

    setMainImage(src, dot) {
        this.mainImage.src = src;
        this.imageNav.querySelectorAll('.modal-image-dot').forEach(d => d.classList.remove('active'));
        if (dot) dot.classList.add('active');
    }

    updateWishlistBtnState() {
        if (!this.currentProduct) return;
        const isSaved = wishlistManager.items.find(item => item.id === this.currentProduct._id);
        const svg = this.wishlistBtn.querySelector('svg');
        if (isSaved) {
            this.wishlistBtn.style.color = '#ff4d4d';
            svg.setAttribute('fill', '#ff4d4d');
        } else {
            this.wishlistBtn.style.color = 'var(--text-faint)';
            svg.setAttribute('fill', 'none');
        }
    }
}

// ============= WISHLIST MANAGER =============
class WishlistManager {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('soliha-wishlist')) || [];
        this.modal = document.getElementById('wishlist-modal');
        this.itemsEl = document.getElementById('wishlist-items');
        this.countEl = document.querySelector('.wishlist-count');
        this.init();
    }

    init() {
        this.updateCounter();
        this.syncHearts();
    }

    toggle(id, name, image) {
        const index = this.items.findIndex(item => item.id === id);
        const heartBtns = document.querySelectorAll(`.wishlist-heart[data-id="${id}"]`);

        if (index > -1) {
            this.items.splice(index, 1);
            heartBtns.forEach(btn => btn.classList.remove('active'));
        } else {
            this.items.push({ id, name, image });
            heartBtns.forEach(btn => {
                btn.classList.add('active', 'heart-pop');
                setTimeout(() => btn.classList.remove('heart-pop'), 400);
            });
        }

        this.save();
        this.updateCounter();
        this.render();
    }

    save() {
        localStorage.setItem('soliha-wishlist', JSON.stringify(this.items));
    }

    updateCounter() {
        if (!this.countEl) return;
        const count = this.items.length;
        this.countEl.innerText = count;
        this.countEl.style.display = count > 0 ? 'flex' : 'none';

        // Animation
        gsap.fromTo(this.countEl, { scale: 1.5 }, { scale: 1, duration: 0.4, ease: "back.out(2)" });
    }

    syncHearts() {
        this.items.forEach(item => {
            const hearts = document.querySelectorAll(`.wishlist-heart[data-id="${item.id}"]`);
            hearts.forEach(h => h.classList.add('active'));
        });
    }

    toggleModal() {
        this.modal.classList.toggle('active');
        if (this.modal.classList.contains('active')) {
            this.render();
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    render() {
        if (!this.itemsEl) return;

        if (this.items.length === 0) {
            this.itemsEl.innerHTML = `
                <div style="text-align: center; padding: 3rem 0;">
                    <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">🤍</span>
                    <p style="color: var(--text-muted);">Your wishlist is currently empty.</p>
                </div>
            `;
            return;
        }

        this.itemsEl.innerHTML = this.items.map(item => `
            <div class="wishlist-item">
                <img src="${item.image || 'assets/placeholder.png'}" alt="${item.name}">
                <div class="wishlist-item-info">
                    <h4>${item.name}</h4>
                    <a href="javascript:void(0)" onclick="wishlistManager.inquire('${item.name.replace(/'/g, "\\'")}')" style="font-size: 0.8rem; color: var(--accent-gold); text-decoration: none; font-weight: 600;">Inquire Now</a>
                </div>
                <button class="wishlist-remove" onclick="wishlistManager.toggle('${item.id}')" aria-label="Remove">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
        `).join('');
    }

    inquire(name) {
        const message = `Assalamu Alaikum! I'm interested in the \"${name}\" from your boutique favorites. Could you tell me more?`;
        const phoneNumber = "2349045308990";
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    }
}

// ============= ORDER HISTORY =============
class OrderHistory {
    constructor() {
        this.modal = document.getElementById('history-modal');
        this.resultsEl = document.getElementById('history-results');
        this.closeBtn = this.modal ? this.modal.querySelector('.modal-close') : null;
        this.baseUrl = window.location.hostname === 'localhost' ? 'http://localhost:3000/api' : '/api';

        if (!this.modal) return;

        this.closeBtn.addEventListener('click', () => this.close());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });

        // Add auto-load if logged in
        document.addEventListener('auth:login', () => {
            if (this.modal.classList.contains('active')) this.lookup();
        });
    }

    // New method to open directly
    show() {
        if (window.authModal?.currentUser) {
            // If logged in, fetch immediately
            this.lookup();
        } else {
            // Show modal with email input
            this.open();
        }
    }

    open() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    async lookup() {
        let email = document.getElementById('track-email').value;
        const token = window.authModal?.token;

        // If logged in, we don't strictly need email, but we can verify
        if (!token && !email) {
            alert('Please enter your email to lookup your history.');
            return;
        }

        this.open();
        this.resultsEl.innerHTML = '<div class="loader-gallery">Retrieving your journey...</div>';

        try {
            const headers = {};
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const url = token
                ? `${this.baseUrl}/orders/history` // Middleware will use token
                : `${this.baseUrl}/orders/history?email=${encodeURIComponent(email)}`;

            const res = await fetch(url, { headers });
            const data = await res.json();

            if (data.success) {
                this.renderHistory(data.data);
            } else {
                this.resultsEl.innerHTML = `<p class="error-state">${data.message || 'Error fetching history.'}</p>`;
            }
        } catch (error) {
            console.error('History Lookup Error:', error);
            this.resultsEl.innerHTML = '<p class="error-state">Connection error. Please try again later.</p>';
        }
    }

    renderHistory(orders) {
        if (orders.length === 0) {
            this.resultsEl.innerHTML = `
                <div style="text-align: center; padding: 3rem 0;">
                    <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">✨</span>
                    <p>No records found for this email yet. Start your journey with your first order!</p>
                </div>
            `;
            return;
        }

        // Ameera Loyalty Branding (Mock logic for V3)
        const orderCount = orders.length;
        let tier = 'Bronze';
        let progress = (orderCount % 5) * 20;
        if (orderCount >= 5) tier = 'Silver';
        if (orderCount >= 10) tier = 'Gold';
        if (orderCount >= 20) tier = 'Platinum';

        const loyaltyHtml = `
            <div class="loyalty-card-wrapper">
                <div class="membership-card-3d">
                    <div class="card-front">
                        <div class="card-brand">SOLIHAH</div>
                        <div class="member-tier">${tier} MEMBER</div>
                        <div class="member-name">${authModal.currentUser.name.toUpperCase()}</div>
                        <div class="member-id">ID: SSB-${Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
                    </div>
                    <div class="card-back">
                        <div class="card-pula">PRIVATE ATELIER ACCESS</div>
                        <ul class="perks-list">
                            <li>Complimentary Alterations</li>
                            <li>VIP Concierge Access</li>
                            <li>Early Collection Drops</li>
                        </ul>
                    </div>
                    ${orderCount > 0 && orders[0].status === 'delivered' ? `
                        <div style="margin-top: 2rem; border-top: 1px solid var(--border-soft); padding-top: 1.5rem;">
                            <button class="btn btn-outline btn-sm" style="width: 100%;" onclick="orderHistory.showCertificate('${orders[0].orderNumber}')">
                                📜 View Certificate of Authenticity
                            </button>
                        </div>
                    ` : ''}
                </div>
            </div>

            <div class="loyalty-card">
                <span class="tier-badge">${tier} Ameera</span>
                <div class="loyalty-progress">
                    <div class="progress-header">
                        <span>Next Tier Progress</span>
                        <span>${progress}%</span>
                    </div>
                    <div class="loyalty-bar">
                        <div class="loyalty-bar-fill" style="width: ${progress}%"></div>
                    </div>
                </div>
                <p style="font-size: 0.8rem; opacity: 0.8;">You've completed ${orderCount} bespoke journeys with us.</p>
                <div style="margin-top: 1rem;">
                    <button class="btn btn-gold btn-sm" style="font-size: 0.6rem; padding: 0.4rem 1rem;" onclick="orderHistory.showCertificate('${orders[0].orderNumber}')">View Recent Certificate</button>
                </div>
            </div>
            </div>
        `;

        this.resultsEl.innerHTML = loyaltyHtml + orders.map(order => {
            const steps = ['placed', 'processing', 'stitching', 'shipped', 'delivered'];
            const currentStepIdx = steps.indexOf(order.status.toLowerCase());

            return `
                <div class="history-item" style="padding: 1.5rem; border-bottom: 3px solid var(--accent-gold-soft); margin-bottom: 2rem; background: #fff; border-radius: 12px; box-shadow: var(--shadow-sm);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2rem;">
                        <div>
                            <strong style="color: var(--primary-deep); font-size: 1.1rem;">Order #${order.orderNumber}</strong>
                            <p style="font-size: 0.8rem; color: var(--text-faint);">${new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div>
                            <span class="badge" style="background: var(--accent-gold-soft); color: var(--accent-gold); padding: 4px 12px; border-radius: 20px; font-size: 0.75rem;">${order.status.toUpperCase()}</span>
                        </div>
                    </div>

                    <!-- Visual Timeline -->
                    <div class="order-timeline">
                        ${steps.map((step, idx) => `
                            <div class="timeline-step ${idx <= currentStepIdx ? 'completed' : ''} ${idx === currentStepIdx ? 'active' : ''}">
                                <div class="step-dot">${idx + 1}</div>
                                <div class="step-label">${step.charAt(0).toUpperCase() + step.slice(1)}</div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="history-details" style="font-size: 0.9rem; margin-top: 1.5rem; background: var(--bg-surface); padding: 1rem; border-radius: 8px;">
                        <p><strong>Items:</strong> ${order.items.map(i => i.productName).join(', ')}</p>
                        <p><strong>Total Amount:</strong> ${currencyManager.formatPrice(order.totalAmount)}</p>
                        <p><strong>Method:</strong> ${order.paymentMethod}</p>
                        ${order.notes ? `<p style="font-style: italic; color: var(--text-faint); margin-top: 0.5rem;">"${order.notes}"</p>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    showCertificate(orderNumber) {
        // Create an elegant certificate modal content
        const modal = document.createElement('div');
        modal.className = 'certificate-backdrop active';
        modal.innerHTML = `
            <div class="certificate-inner">
                <button class="cert-close" onclick="this.parentElement.parentElement.remove()">×</button>
                <div class="cert-gold-border">
                    <div class="cert-content">
                        <div class="cert-header">SOLIHAH</div>
                        <div class="cert-title" style="font-family: inherit; font-size: 2.5rem; color: #101814; margin-bottom: 2rem;">Certificate of Authenticity</div>
                        <div class="cert-seal" style="width: 80px; height: 80px; border: 2px solid #d4af6a; border-radius: 50%; margin: 0 auto 2rem; display: flex; align-items: center; justify-content: center;">
                            <span class="seal-inner" style="font-weight: 900; color: #d4af6a;">SS</span>
                        </div>
                        <p class="cert-text">This document certifies that the bespoke garment assigned to Order <strong>#${orderNumber}</strong> has been meticulously handcrafted in our private atelier.</p>
                        <p class="cert-subtext">Ensuring the highest standards of modesty, quality, and artisan craftsmanship.</p>
                        <div class="cert-footer" style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid rgba(212, 175, 106, 0.3); padding-top: 2rem; margin-top: 1rem;">
                            <div class="cert-date">${new Date().toLocaleDateString()}</div>
                            <div class="cert-signature" style="font-family: cursive; font-size: 1.5rem;">Olatunji Soliat</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
}

// ============= SUNNAH STYLE BLOG (V5) =============
class SunnahBlog {
    constructor() {
        this.container = document.getElementById('sunnah-blog-dashboard');
        if (!this.container) return;
        this.render();
    }

    render() {
        const posts = [
            { title: 'The Virtue of Modesty', date: '7 Jan', excerpt: 'Modesty is a branch of faith...' },
            { title: 'Choosing Silk for Eid', date: '5 Jan', excerpt: 'How to select the finest silk...' }
        ];

        this.container.innerHTML = `
            <h4 style="margin-bottom: 1rem; color: var(--accent-gold);">Sunnah Style Journal</h4>
            <div class="sunnah-grid">
                ${posts.map(post => `
                    <div class="sunnah-post-mini" style="background: rgba(255,255,255,0.05); padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                        <small style="color: var(--accent-gold);">${post.date}</small>
                        <h5 style="margin: 0.5rem 0;">${post.title}</h5>
                        <p style="font-size: 0.8rem; opacity: 0.7;">${post.excerpt}</p>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// Order Tracking System
class OrderManager {
    constructor() {
        this.orders = JSON.parse(localStorage.getItem('soliha_orders')) || [];
        this.trackModal = document.getElementById('track-order-modal');
        this.inputId = document.getElementById('track-order-id');
        this.resultDiv = document.getElementById('tracking-result');
    }

    createOrder(productName, category, size, color) {
        const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
        const newOrder = {
            id: orderId,
            product: productName,
            category: category,
            size: size || 'Standard',
            color: color || 'As Shown',
            status: 'Order Placed',
            date: new Date().toISOString()
        };

        this.orders.push(newOrder);
        localStorage.setItem('soliha_orders', JSON.stringify(this.orders));

        // Trigger Email Notification (Non-blocking)
        fetch('/api/notify-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                orderId: orderId,
                product: productName,
                category: category,
                size: size,
                color: color
            })
        }).catch(err => console.log('Email notification failed (backend likely offline):', err));

        // Simulate status update
        setTimeout(() => {
            newOrder.status = 'Processing';
            this.updateOrder(newOrder);
        }, 60000);

        return orderId;
    }

    updateOrder(updatedOrder) {
        const index = this.orders.findIndex(o => o.id === updatedOrder.id);
        if (index !== -1) {
            this.orders[index] = updatedOrder;
            localStorage.setItem('soliha_orders', JSON.stringify(this.orders));
        }
    }

    async trackOrder() {
        if (!this.inputId) return;
        const id = this.inputId.value.trim().toUpperCase();
        if (!id) return;

        this.resultDiv.style.display = 'block';
        this.resultDiv.innerHTML = '<p style="text-align: center; color: var(--accent-gold);">Searching our atelier records...</p>';

        try {
            const res = await fetch(`${window.CONFIG?.API_URL || '/api'}/orders/${id}`);
            const result = await res.json();

            if (result.success) {
                const order = result.data;
                this.resultDiv.style.borderLeft = '4px solid var(--accent-gold)';
                this.resultDiv.innerHTML = `
                    <div class="tracking-item">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                            <h4 id="t-status-title">Order Status</h4>
                            <span id="t-status-badge" class="badge" style="background: var(--accent-gold); color: var(--primary-deep); padding: 4px 12px; border-radius: 20px; font-weight: bold;">${order.status.toUpperCase()}</span>
                        </div>
                        <h5 id="t-product-name" style="color: var(--primary-deep); margin-bottom: 0.5rem;">Order #${order.orderNumber}</h5>
                        <div id="t-details" style="font-size: 0.9rem; line-height: 1.6;">
                            Customer: ${order.customer.name}<br>
                            Items: ${order.items.map(i => i.productName).join(', ')}<br>
                            Last Updated: ${new Date(order.updatedAt).toLocaleDateString()}
                        </div>
                        ${order.status === 'delivered' ? `
                            <button class="btn btn-gold btn-sm" style="width: 100%; margin-top: 1rem;" onclick="orderHistory.showCertificate('${order.orderNumber}')">
                                📜 View Certificate of Authenticity
                            </button>
                        ` : ''}
                    </div>
                `;
            } else {
                // fall back to local storage check for legacy/unsynced orders
                const localOrder = this.orders.find(o => o.id === id);
                if (localOrder) {
                    this.renderLocalOrder(localOrder);
                } else {
                    this.resultDiv.style.borderLeft = '4px solid #dc3545';
                    this.resultDiv.innerHTML = `
                        <div style="text-align: center; padding: 1rem;">
                            <h4 style="color: #dc3545;">Order Not Found</h4>
                            <p style="font-size: 0.85rem; margin-top: 0.5rem;">Please check your ID or contact us on WhatsApp if the issue persists.</p>
                        </div>
                    `;
                }
            }
        } catch (error) {
            console.error('Tracking Error:', error);
            this.resultDiv.innerHTML = '<p style="color: #dc3545;">Connection error. Please try again later.</p>';
        }
    }

    renderLocalOrder(order) {
        this.resultDiv.style.borderLeft = '4px solid var(--accent-gold)';
        this.resultDiv.innerHTML = `
            <div class="tracking-item">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <h4>Order Status</h4>
                    <span class="badge" style="background: var(--accent-gold); color: var(--primary-deep); padding: 4px 12px; border-radius: 20px; font-weight: bold;">${order.status.toUpperCase()}</span>
                </div>
                <h5 style="color: var(--primary-deep); margin-bottom: 0.5rem;">Order #${order.id}</h5>
                <div style="font-size: 0.9rem; line-height: 1.6;">
                    Product: ${order.product}<br>
                    Size: ${order.size} | Color: ${order.color}<br>
                    Date: ${new Date(order.date).toLocaleDateString()}
                </div>
            </div>
        `;
    }

    openTrackingModal() {
        if (this.trackModal) {
            this.trackModal.classList.add('active');
            this.inputId.value = '';
            this.resultDiv.style.display = 'none';
        }
    }

    closeTrackingModal() {
        if (this.trackModal) this.trackModal.classList.remove('active');
    }
}

// ============= HAYA AI ASSISTANT =============
class HayaAI {
    constructor() {
        this.chatWindow = document.getElementById('ai-chat-window');
        this.optionsContainer = document.getElementById('ai-options');
        this.resultsGrid = document.getElementById('ai-results');
        this.restartBtn = document.getElementById('ai-restart');

        if (!this.chatWindow) return;

        this.init();
    }

    init() {
        this.optionsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('ai-chip')) {
                const value = e.target.dataset.value;
                const label = e.target.innerText;
                this.handleSelection(value, label);
            }
        });

        if (this.restartBtn) {
            this.restartBtn.addEventListener('click', () => this.restart());
        }

        // New Chat Input Listeners (V5 Expansion)
        this.chatInput = document.getElementById('ai-chat-input');
        this.sendBtn = document.getElementById('ai-chat-send');

        if (this.sendBtn) {
            this.sendBtn.addEventListener('click', () => this.handleChat());
        }
        if (this.chatInput) {
            this.chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleChat();
            });
        }
    }

    handleChat() {
        const query = this.chatInput.value.trim();
        if (!query) return;

        this.chatInput.value = '';
        this.addMessage(query, 'user');
        this.processQuery(query.toLowerCase());
    }

    async processQuery(query) {
        // Thinking state
        this.addMessage('Thinking...', 'bot');
        const botMsgs = document.querySelectorAll('.ai-message.bot');
        const lastBotMsg = botMsgs[botMsgs.length - 1];

        try {
            const res = await fetch(`${window.CONFIG?.API_URL || '/api'}/ai/query`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query })
            });

            const result = await res.json();

            if (result.success) {
                lastBotMsg.innerText = result.data.reply;
                if (result.data.products && result.data.products.length > 0) {
                    this.renderResults(result.data.products);
                }
            } else {
                lastBotMsg.innerText = "I'm having a bit of trouble connecting to my knowledge base. Please try again or message us on WhatsApp for immediate styling advice!";
            }
        } catch (error) {
            console.error('AI Fetch Error:', error);
            lastBotMsg.innerText = "I'm sorry, I'm temporarily offline. Let's talk more once the connection is back!";
        }

        this.chatWindow.scrollTop = this.chatWindow.scrollHeight;
    }

    async handleSelection(value, label) {
        // 1. Add User Message
        this.addMessage(label, 'user');
        this.optionsContainer.style.display = 'none';

        // 2. Bot Thinking
        this.addMessage('Splendid choice. Curating our finest pieces for your ' + label + '...', 'bot');

        // 3. Fetch/Filter Recommendations
        try {
            const response = await fetch('/api/products?category=' + (value === 'eid' ? 'abaya' : value === 'wedding' ? 'luxury_bespoke' : 'all'));
            const data = await response.json();

            if (data.success) {
                this.renderResults(data.data.slice(0, 4));
            } else {
                this.addMessage('I apologize, but I couldn\'t find the perfect match right now. Perhaps our full collection would inspire you?', 'bot');
            }
        } catch (e) {
            console.error('AI Recommend Error:', e);
            this.addMessage('Our digital atelier is momentarily quiet. Please browse our gallery below.', 'bot');
        }

        this.restartBtn.style.display = 'inline-block';
    }

    addMessage(text, type) {
        const msg = document.createElement('div');
        msg.className = `ai-message ${type}`;
        msg.innerText = text;
        this.chatWindow.appendChild(msg);
        this.chatWindow.scrollTop = this.chatWindow.scrollHeight;
    }

    renderResults(products) {
        if (products.length === 0) {
            this.addMessage('Every piece we create is unique. Here are some of our signatures that might suit your grace.', 'bot');
            return;
        }

        this.resultsGrid.style.display = 'grid';
        this.resultsGrid.innerHTML = products.map(p => `
            <div class="ai-result-card" onclick="productModal.open('${p._id}')">
                <img src="${p.images[0]}" alt="${p.name}">
                <div class="ai-result-info">
                    <h4>${p.name}</h4>
                    <p style="font-size: 0.8rem; color: var(--accent-gold);">${currencyManager.formatPrice(p.price)}</p>
                </div>
            </div>
        `).join('');
    }

    restart() {
        this.chatWindow.innerHTML = `
            <div class="ai-message bot">
                Assalamu Alaikum! I am Haya, your personal stylist. What occasion are we dressing for today?
            </div>
        `;
        this.optionsContainer.style.display = 'flex';
        this.resultsGrid.style.display = 'none';
        this.restartBtn.style.display = 'none';
    }
}
class PaymentManager {
    constructor() {
        this.baseUrl = window.location.hostname === 'localhost' ? 'http://localhost:3000/api' : '/api';
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('payment-btn')) {
                e.preventDefault();
                const pId = e.target.dataset.productId;
                const pName = e.target.dataset.productName;
                const amount = e.target.dataset.amount;
                this.checkout(pId, pName, amount);
            }
        });
    }

    async checkout(productId, productName, amount) {
        if (!authModal.currentUser) {
            alert('Please login to place an order.');
            authModal.open();
            return;
        }

        try {
            // 1. Create Order in Backend
            const orderRes = await fetch(`${this.baseUrl}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authModal.token}`
                },
                body: JSON.stringify({
                    items: [{
                        product: productId,
                        productName: productName,
                        quantity: 1,
                        price: amount
                    }],
                    totalAmount: amount,
                    customer: {
                        name: authModal.currentUser.name,
                        email: authModal.currentUser.email,
                        phone: authModal.currentUser.phone || '0000000000'
                    }
                })
            });

            const orderData = await orderRes.json();

            if (orderData.success) {
                const orderId = orderData.data._id;

                // 2. Initialize Payment
                const payRes = await fetch(`${this.baseUrl}/orders/pay/${orderId}`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${authModal.token}`
                    }
                });

                const payData = await payRes.json();

                if (payData.success) {
                    // Redirect to Paystack
                    window.location.href = payData.authorization_url;
                } else {
                    alert('Payment initialization failed: ' + payData.message);
                }
            } else {
                alert('Order creation failed: ' + orderData.message);
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('An error occurred during checkout. Please try again.');
        }
    }
}

// ============= MEASUREMENT ASSISTANT =============
class MeasurementAssistant {
    constructor() {
        this.hotspots = document.querySelectorAll('.hotspot');
        this.tipCard = document.getElementById('guide-tip-card');

        if (!this.hotspots.length) return;
        this.init();
    }

    init() {
        this.hotspots.forEach(spot => {
            spot.addEventListener('mouseenter', () => {
                const tip = spot.dataset.tip;
                const parts = tip.split(':');
                this.tipCard.innerHTML = `
                    <div class="tip-icon">📏</div>
                    <h3>${parts[0]}</h3>
                    <p>${parts[1]}</p>
                `;
                this.tipCard.style.borderColor = 'var(--accent-gold)';
                this.tipCard.style.transform = 'scale(1.02)';
            });

            spot.addEventListener('mouseleave', () => {
                this.tipCard.style.transform = 'scale(1)';
            });
        });
    }
}
// ============= SPIRITUAL ASSISTANT (V5) =============
class SpiritualAssistant {
    constructor() {
        this.prayerNameEl = document.getElementById('next-prayer-name');
        this.prayerTimeEl = document.getElementById('next-prayer-time');

        if (!this.prayerNameEl) return;
        this.init();
    }

    init() {
        this.updatePrayers();
        setInterval(() => this.updatePrayers(), 60000); // Update every minute
    }

    updatePrayers() {
        const now = new Date();
        const hour = now.getHours();

        let next = { name: 'Fajr', time: '05:30' };

        if (hour >= 5 && hour < 13) next = { name: 'Dhuhr', time: '13:00' };
        else if (hour >= 13 && hour < 16) next = { name: 'Asr', time: '16:15' };
        else if (hour >= 16 && hour < 19) next = { name: 'Maghrib', time: '19:05' };
        else if (hour >= 19 && hour < 21) next = { name: 'Isha', time: '20:30' };
        else if (hour >= 21 || hour < 5) next = { name: 'Fajr', time: '05:30' };

        this.prayerNameEl.innerText = next.name;
        this.prayerTimeEl.innerText = next.time;
    }
}

class FabricAtelier {
    constructor() {
        this.container = document.querySelector('.fabric-main-display');
        this.img = document.getElementById('active-fabric-img');
        this.lens = document.getElementById('fabric-lens');
        this.pills = document.querySelectorAll('.fabric-pill');

        this.nameEl = document.getElementById('fabric-name');
        this.descEl = document.getElementById('fabric-desc');
        this.breathBar = document.getElementById('spec-breath');
        this.drapeBar = document.getElementById('spec-drape');

        if (!this.container) return;

        this.init();
    }

    init() {
        this.container.addEventListener('mousemove', (e) => this.moveLens(e));
        this.container.addEventListener('mouseenter', () => this.lens.style.display = 'block');
        this.container.addEventListener('mouseleave', () => this.lens.style.display = 'none');

        this.pills.forEach(pill => {
            pill.addEventListener('click', () => this.switchFabric(pill));
        });
    }

    moveLens(e) {
        const rect = this.container.getBoundingClientRect();
        const x = e.pageX - rect.left - window.pageXOffset;
        const y = e.pageY - rect.top - window.pageYOffset;

        // Lens position
        let posX = x - this.lens.offsetWidth / 2;
        let posY = y - this.lens.offsetHeight / 2;

        // Constraints
        if (posX < 0) posX = 0;
        if (posX > rect.width - this.lens.offsetWidth) posX = rect.width - this.lens.offsetWidth;
        if (posY < 0) posY = 0;
        if (posY > rect.height - this.lens.offsetHeight) posY = rect.height - this.lens.offsetHeight;

        this.lens.style.left = posX + 'px';
        this.lens.style.top = posY + 'px';

        // Zoom effect using background image
        const ratio = 2.5; // Zoom factor
        this.lens.style.backgroundImage = `url('${this.img.src}')`;
        this.lens.style.backgroundSize = (rect.width * ratio) + 'px ' + (rect.height * ratio) + 'px';
        this.lens.style.backgroundPosition = `-${(x * ratio) - (this.lens.offsetWidth / 2)}px -${(y * ratio) - (this.lens.offsetHeight / 2)}px`;
    }

    switchFabric(pill) {
        this.pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const { img, name, desc, breath, drape } = pill.dataset;

        // Transition effect
        gsap.to(this.img, {
            opacity: 0, duration: 0.3, onComplete: () => {
                this.img.src = img;
                this.nameEl.innerText = name;
                this.descEl.innerText = desc;
                this.breathBar.style.width = breath + '%';
                this.drapeBar.style.width = drape + '%';
                gsap.to(this.img, { opacity: 1, duration: 0.3 });
            }
        });
    }
}

// ============= SOCIAL PROOF ENHANCED =============
class SocialProof {
    constructor() {
        this.toast = document.getElementById('social-proof');
        this.messageEl = document.getElementById('toast-message');
        this.timeEl = document.getElementById('toast-time');

        this.locations = ['Lagos', 'Abuja', 'Ibadan', 'Port Harcourt', 'Kano', 'Osogbo', 'Dubai', 'London'];
        this.items = ['Bespoke Abaya', 'Royal Thobe', 'Silk Kaftan', 'Luxury Hijab Set', 'Senator Suit'];
        this.actions = ['just booked a fitting', 'reserved a custom piece', 'started a bespoke journey', 'placed an order'];

        if (!this.toast) return;

        // Wait a bit before first toast
        setTimeout(() => this.showRandomToast(), 5000);
    }

    showRandomToast() {
        const location = this.locations[Math.floor(Math.random() * this.locations.length)];
        const item = this.items[Math.floor(Math.random() * this.items.length)];
        const action = this.actions[Math.floor(Math.random() * this.actions.length)];

        this.messageEl.innerHTML = `Someone from <strong>${location}</strong> ${action}: <em>${item}</em>`;
        this.timeEl.innerText = 'Just now';

        this.toast.classList.add('active');

        setTimeout(() => {
            this.toast.classList.remove('active');
            // Next one after 20-40 seconds
            setTimeout(() => this.showRandomToast(), Math.random() * 20000 + 20000);
        }, 6000);
    }
}

// ============= APPRENTICE MANAGER =============
class ApprenticeManager {
    constructor() {
        this.form = document.getElementById('apprentice-form');
        this.statusEl = document.getElementById('app-status');

        if (!this.form) return;

        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    async handleSubmit(e) {
        e.preventDefault();
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;

        this.statusEl.className = 'form-status';
        this.statusEl.innerText = 'Processing application...';
        submitBtn.disabled = true;
        submitBtn.innerText = 'Applying...';

        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        try {
            const res = await fetch('https://formspree.io/f/xaqnkbon', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                this.statusEl.innerText = 'Alhamdulillah! Application successful. We will contact you soon.';
                this.statusEl.classList.add('success');
                this.form.reset();
            } else {
                throw new Error(result.error || 'Submission failed');
            }
        } catch (error) {
            this.statusEl.innerText = error.message;
            this.statusEl.classList.add('error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerText = originalText;
        }
    }
}

// ============= PARALLAX LOGIC =============
const initParallax = () => {
    if (typeof gsap === 'undefined') return;

    gsap.to(".parallax-bg", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
            trigger: ".lookbook-parallax-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // Reveal animations for all sections
    const reveals = gsap.utils.toArray(".reveal, .reveal-left, .reveal-right");
    if (reveals.length === 0) return;

    reveals.forEach(el => {
        const x = el.classList.contains('reveal-left') ? -50 : (el.classList.contains('reveal-right') ? 50 : 0);

        // Hide element only if GSAP is ready to animate it in
        gsap.set(el, {
            opacity: 0,
            y: el.classList.contains('reveal') ? 40 : 0,
            x: x
        });


        gsap.to(el, {
            y: 0,
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none none"
            }
        });
    });
};

// ============= SOCIAL PROOF SYSTEM (V2) =============

class SocialProofSystem {
    constructor() {
        this.container = document.body;
        this.activities = [
            "Someone in Lagos just inquired about the Royal Abaya",
            "A new order for Chiffon Hijab was placed in Abuja",
            "3 people are currently viewing our Modesty Journal",
            "Bespoke Consultation booked just now in Ibadan",
            "Elegant Niqab collection restock alert!",
            "New subscription for our Fashion Newsletter",
            "Premium fabric selection updated by our lead tailor",
            "A customer just liked the 'Haya' Boutique values"
        ];
        this.init();
    }

    init() {
        // Start showing social proof after 5 seconds
        setTimeout(() => this.showNext(), 5000);
    }

    showNext() {
        const activity = this.activities[Math.floor(Math.random() * this.activities.length)];
        this.createToast(activity);

        // Schedule next toast between 15 and 30 seconds
        const nextDelay = Math.floor(Math.random() * (30000 - 15000 + 1) + 15000);
        setTimeout(() => this.showNext(), nextDelay);
    }

    createToast(message) {
        // If toast already exists, remove it first for clean transition
        const existing = document.querySelector('.social-proof-toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'social-proof-toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 30px;
            background: white;
            padding: 12px 20px;
            border-radius: 50px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 10000;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
            border-left: 4px solid var(--accent-gold);
        `;

        const icon = document.createElement('div');
        icon.innerHTML = '✨';
        icon.style.fontSize = '1.2rem';

        const text = document.createElement('div');
        text.innerHTML = `<span style="font-size: 0.85rem; color: var(--text-primary); font-weight: 500;">${message}</span>`;

        toast.appendChild(icon);
        toast.appendChild(text);
        document.body.appendChild(toast);

        // Force reflow and animate in
        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        });

        // Remove after 6 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 6000);
        }, 6000);
    }
}

// Global Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Basic interaction initializers
    initParallax();

    // Feature initializers
    new TranslationEngine();
    new CurrencyManager();
    new WishlistManager();
    new NewsletterManager();
    new SocialProofSystem();
    new MeasurementAssistant();
    new SpiritualAssistant();
    new ApprenticeshipManager();
    new ProductLoader();
    window.measureModal = new MeasurementModal();

    // Specific Navigation handling
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Scroll handling for floating nav
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});


