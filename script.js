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
});
