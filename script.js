document.addEventListener("DOMContentLoaded", function() {
    
    // Initialize AOS Animations
    AOS.init({
        once: true,
        offset: 50,
        duration: 800,
        easing: 'ease-in-out-cubic'
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById("mainNav");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Adjust for navbar offset
                const navHeight = navbar.offsetHeight;
                window.scrollTo({
                    top: targetElement.offsetTop - navHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Dynamic Mobile Bottom Tab Bar Injection
    function injectBottomNav() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        // Define all available tabs
        const allTabs = [
            { id: 'index.html', icon: 'bi-house-door', label: 'Home' },
            { id: 'programs.html', icon: 'bi-activity', label: 'Programs' },
            { id: 'membership.html', icon: 'bi-gem', label: 'Plans' },
            { id: 'trainers.html', icon: 'bi-person-badge', label: 'Trainers' },
            { id: 'gallery.html', icon: 'bi-images', label: 'Gallery' },
            { id: 'contact.html', icon: 'bi-envelope', label: 'Contact' }
        ];

        // Filter out the current page to ensure exactly 5 tabs show
        const activeTabs = allTabs.filter(tab => tab.id !== currentPage);

        // Build HTML
        let html = '<ul class=\"tab-nav\">';
        activeTabs.forEach(tab => {
            html += `<li class=\"tab-item\"><a href=\"${tab.id}\" class=\"tab-link\"><i class=\"bi ${tab.icon} tab-icon\"></i>${tab.label}</a></li>`;
        });
        html += '</ul>';

        // Inject into DOM
        const navContainer = document.createElement('nav');
        navContainer.className = 'mobile-tab-bar d-lg-none';
        navContainer.innerHTML = html;
        document.body.appendChild(navContainer);
    }

    injectBottomNav();

    // ----------------------------------------
    // Scroll-Driven Image Sequence Animation
    // ----------------------------------------
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const scrollSection = document.getElementById('hero-scroll-section');
        const heroText = document.getElementById('hero-text');
        
        const frameCount = 133;
        const currentFrame = index => (
            `assets/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
        );
        
        const images = [];
        let imagesLoaded = 0;
        let animationReady = false;
        
        // Resize canvas to cover screen
        let lastWidth = 0; // Start at 0 so the first resizeCanvas() call always runs
        function resizeCanvas() {
            // On mobile, only resize when width changes (ignore height-only changes from URL bar show/hide)
            if (window.innerWidth < 992 && lastWidth !== 0 && window.innerWidth === lastWidth) {
                return;
            }
            lastWidth = window.innerWidth;
            
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            if (imagesLoaded > 0 && images[currentIndex] && images[currentIndex].complete) {
                renderImage(currentIndex);
            }
        }
        window.addEventListener('resize', resizeCanvas);
        
        // Emulate object-fit: cover
        function renderImage(index) {
            const img = images[index];
            if (!img || !img.complete) return;
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;
            
            let drawWidth = canvas.width;
            let drawHeight = canvas.height;
            let offsetX = 0;
            let offsetY = 0;
            
            if (canvasRatio > imgRatio) {
                // Canvas is wider than image
                drawHeight = canvas.width / imgRatio;
                offsetY = (canvas.height - drawHeight) / 2;
            } else {
                // Canvas is taller than image
                drawWidth = canvas.height * imgRatio;
                offsetX = (canvas.width - drawWidth) / 2;
            }
            
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
        
        let currentIndex = 0;
        
        // Preload images
        for(let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.onload = () => {
                imagesLoaded++;
                if (imagesLoaded === 1) {
                    resizeCanvas();
                    renderImage(0); // Show first frame initially
                }
                if (imagesLoaded === frameCount) {
                    animationReady = true;
                }
            };
            img.src = currentFrame(i);
            images.push(img);
        }
        
        let ticking = false;
        
        function handleScroll() {
            if (!scrollSection) return;
            
            const rect = scrollSection.getBoundingClientRect();
            // Start when top hits viewport top (0), end when bottom hits viewport bottom
            const maxScroll = scrollSection.offsetHeight - window.innerHeight;
            let scrollProgress = -rect.top / maxScroll;
            
            scrollProgress = Math.max(0, Math.min(1, scrollProgress));
            
            // Map progress to frame index
            const targetIndex = Math.min(
                frameCount - 1, 
                Math.floor(scrollProgress * frameCount)
            );
            
            if (targetIndex !== currentIndex && images[targetIndex] && images[targetIndex].complete) {
                currentIndex = targetIndex;
                renderImage(currentIndex);
            }
            
            // Fade text on scroll
            if (heroText) {
                // Fade out text mostly within the first 30% of scroll
                const textFader = Math.max(0, 1 - (scrollProgress * 3));
                heroText.style.opacity = textFader;
                heroText.style.transform = `translateY(${scrollProgress * 50}px)`;
            }
            ticking = false;
        }

        // Scroll listener for sequence playback
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(handleScroll);
                ticking = true;
            }
        });
    }

});
