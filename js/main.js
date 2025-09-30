document.addEventListener('DOMContentLoaded', function() {
    // Handle preloader
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('main-content');
    
    // Hide preloader and show content when page is fully loaded
    window.addEventListener('load', function() {
        // Small delay to ensure all assets are loaded
        setTimeout(function() {
            if (preloader) {
                preloader.classList.add('hidden');
            }
            
            if (mainContent) {
                mainContent.classList.add('loaded');
            }
        }, 300);
    });
    
    // Initialize scroll progress bar
    const backToTopButton = document.getElementById("back-to-top");
    const scrollProgressBar = document.getElementById("scroll-progress-bar");
    
    // Mobile menu elements
    const mobileMenu = document.getElementById('mobile-menu');
    const openMenuBtn = document.getElementById('open-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const navLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
    
    // Function to open mobile menu
    function openMenu() {
        if (mobileMenu) {
            mobileMenu.classList.remove('-translate-x-full');
        }
    }
    
    // Function to close mobile menu
    function closeMenu() {
        if (mobileMenu) {
            mobileMenu.classList.add('-translate-x-full');
        }
    }
    
    // Event listeners for mobile menu
    if (openMenuBtn) {
        openMenuBtn.addEventListener('click', openMenu);
    }
    
    if (closeMenuBtn) {
        closeMenuBtn.addEventListener('click', closeMenu);
    }
    
    // Close menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    function updateScrollProgress() {
        const {
            scrollTop,
            scrollHeight,
            clientHeight
        } = document.documentElement;
        const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
        scrollProgressBar.style.width = `${scrollPercent}%`;
    }
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add("visible");
            backToTopButton.classList.remove("hidden");
        } else {
            backToTopButton.classList.add("hidden");
            setTimeout(() => {
                if (window.scrollY <= 300) {
                    backToTopButton.classList.remove("visible");
                }
            }, 300);
        }
        updateScrollProgress();
        
        // Animate skill progress bars when they come into view
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                item.classList.add('visible');
            }
        });
    });
    
    backToTopButton.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
    
    updateScrollProgress();
    
    // Initialize Slick carousel for testimonials if jQuery is loaded
    if (typeof $ !== 'undefined' && typeof $.fn.slick !== 'undefined') {
        $('.testimonial-carousel').slick({
            dots: true,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            adaptiveHeight: true,
            arrows: true,
            autoplay: true,
            autoplaySpeed: 5000,
            fade: true,
            cssEase: 'linear'
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add active class to navigation items on scroll
    const sections = document.querySelectorAll("section");
    const navLinksDesktop = document.querySelectorAll("nav a");
    
    window.addEventListener("scroll", () => {
        let current = "";
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute("id");
            }
        });
        
        navLinksDesktop.forEach(link => {
            link.classList.remove("bg-primary", "text-white");
            link.classList.add("hover:bg-primary/10", "dark:hover:bg-primary/20", "text-slate-700", "dark:text-slate-300");
            
            if (link.getAttribute("href") === `#${current}`) {
                // For Resume link, which has a different style
                if (link.textContent.trim() === "Resume") {
                    link.classList.remove("hover:bg-primary/10", "dark:hover:bg-primary/20", "text-slate-700", "dark:text-slate-300");
                    link.classList.add("bg-primary", "text-white");
                } else {
                    link.classList.add("font-bold");
                }
            }
        });
        
        // Also update mobile nav links
        navLinks.forEach(link => {
            if (link.getAttribute("href") === `#${current}`) {
                // Add any mobile-specific active state styling here if needed
            }
        });
    });
    
    // Animate skill bars on initial load if they're in view
    setTimeout(() => {
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                item.classList.add('visible');
            }
        });
    }, 500);
    
    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // In a real application, you would send the form data to a server here
            // For this example, we'll just show a success message
            alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
            contactForm.reset();
        });
    }
    
    // Project data
    const projectData = [
        {
            id: 1,
            title: "Customer Segmentation Analysis",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8jS-I-6KVHHZYQ_bsoVkv4ZJR8GowBsn1c0Uy-cNO2fYgcWJ8Gw6KuoWNAw6c262jc9bUNm9GChpHKniNGXya_T9Jug08Qk6ord_L-satDfepktjI8wf3sVe6P1aYrlYwvXbTKNJ1JGyzrgaHC3heH5BfzSxdr7-DQlkIM0aZbeH1J868W5JkqCdxZ-B8JmbMywO7KhDxxYbESEE7NYCD4Dp8ZwrdMpN_DkpjQmfc2AvU1V3O_VCvazvUyUxHQxPSz_VLFwXBlmk",
            technologies: ["Python", "SQL", "Tableau", "Excel"],
            description: "Developed a customer segmentation model using clustering techniques to identify key customer segments and tailor marketing strategies. The analysis involved processing large datasets to uncover patterns in customer behavior, which directly informed targeted marketing campaigns. The results led to a 25% increase in customer engagement and a 15% boost in conversion rates.",
            demoLink: "#",
            githubLink: "#"
        },
        {
            id: 2,
            title: "Sales Forecasting Model",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-Uli5O238aPkQcSMAwMUjHANH2B53bXQOx2DLhM2FXPygsVHnYShh65fBccf-ph1Yj--XLsC5fOuGeL-wPgQ5rN9E59fNxAS5AhLtddbpkf-7MPlKf7sMp-UUGeDVDPO3t27wg5ThIe2y7s81wFTAlJzSOyvz3mhbi4O90gpryqkxjz-JCAeh4xU7YZIODbP-NLXxHzGIC60yfsI4Dv7MF5AottuWNbIm6S3LhPE4iBzeIEB-SILK3DqbeXdBZHbAf87kvnAhIho",
            technologies: ["Python", "R", "Time Series Analysis", "Forecasting"],
            description: "Built a sales forecasting model using time series analysis to predict future sales trends and optimize inventory management. The model incorporated historical sales data, seasonal trends, and external factors to provide accurate predictions. Implementation resulted in a 20% reduction in excess inventory and improved supply chain efficiency.",
            demoLink: "#",
            githubLink: "#"
        },
        {
            id: 3,
            title: "Market Basket Analysis",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4o-8xr8TuPP4dUqHIq5zdnWAeZFqBLR-Dmb7ClqQfm5ABpLe8qmCtcelKo_3qYtKDzwWkXjSxc0xnjDh5_kDkOVbRPBE7puE6SFnsKxhDTuutyvCyn4tp-vZZwy0QU5I9VbL_SnHpp8CuKWZwpWTAU6lOmOKwh71O5RhgjC-TlBeo3aJEyLbg73OVUoVclM0bTAmfyKPKV8Wyi8bP4oSJalgD7kg6KFj3wdKpB47wzcX2sEFAqwPZwjw2bllYYXDC3WLYCyxXaMw",
            technologies: ["Python", "Association Rules", "Market Analysis", "Data Mining"],
            description: "Conducted market basket analysis to identify frequently co-purchased products, informing cross-selling and up-selling strategies. The analysis revealed unexpected product associations that were leveraged in recommendation engines and promotional campaigns. This led to a 15% increase in average order value and enhanced customer satisfaction through personalized recommendations.",
            demoLink: "#",
            githubLink: "#"
        },
        {
            id: 4,
            title: "Website Traffic Analysis",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLMdQA93GELHZuxAXOJYfGNAIxVYF8bSHON_XICl8C5NRkH6H0fiWfk-rBCXW5pv_HYrRUf87Cuxv-YgVnmFFEB-A2ZcwrIDrupedQWmokWpjmTs6n0nRU0fs57HouD5uPu6rWXRRwtNLMTqhYSsQP2nMXv-WkIwpdsBA5s1VXNJmKpGO8NvGtISvV61Yio2qJBfb3Uc9R7OiPJbpWlwGmTHI-X2ijEHSU4BwAnaw20HtL_D82S59QfCzUkThoLNrqepCcioeYDt4",
            technologies: ["Google Analytics", "Python", "Data Visualization", "User Behavior"],
            description: "Analyzed website traffic data to identify user behavior patterns and optimize website design for better user engagement. The analysis included heat mapping, funnel analysis, and conversion rate optimization. Based on insights, the website was redesigned to improve user flow, resulting in a 30% increase in user engagement and a 20% improvement in conversion rates.",
            demoLink: "#",
            githubLink: "#"
        }
    ];
    
    // Certificate data
    const certificateData = [
        {
            id: 1,
            title: "British Airways Data Science Simulation",
            image: "/images/BRITISH AIRWAY.jpg",
            organization: "Forage",
            date: "Issued on December, 2024",
            link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/tMjbs76F526fF5v3G/NjynCWzGSaWXQCxSX_tMjbs76F526fF5v3G_5N9ECocBZCLZEujip_1735408292246_completion_certificate.pdf"
        },
        {
            id: 2,
            title: "Applied Data Science Lab",
            image: "/images/wordquant.PNG",
            organization: "WorldQuant University",
            date: "Issued on August, 2023",
            link: "https://www.credly.com/badges/0141ba8c-e8f9-4392-a72c-314eef2df90c/linked_in_profile"
        }
    ];
    
    // Modal elements
    const projectModal = document.getElementById('project-modal');
    const certificateModal = document.getElementById('certificate-modal');
    const closeProjectModal = document.getElementById('close-project-modal');
    const closeCertificateModal = document.getElementById('close-certificate-modal');
    
    // Open project modal
    function openProjectModal(projectId) {
        const project = projectData.find(p => p.id == projectId);
        if (!project) return;
        
        // Populate modal with project data
        document.getElementById('project-modal-title').textContent = project.title;
        document.getElementById('project-modal-image').src = project.image;
        document.getElementById('project-modal-image').alt = project.title;
        document.getElementById('project-modal-description').textContent = project.description;
        
        // Populate technologies
        const techContainer = document.getElementById('project-modal-tech');
        techContainer.innerHTML = '';
        project.technologies.forEach(tech => {
            const span = document.createElement('span');
            span.className = 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary px-3 py-1 rounded-full text-sm font-medium';
            span.textContent = tech;
            techContainer.appendChild(span);
        });
        
        // Set links
        document.getElementById('project-modal-demo').href = project.demoLink;
        document.getElementById('project-modal-github').href = project.githubLink;
        
        // Show modal
        projectModal.classList.remove('hidden');
        projectModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
    
    // Open certificate modal
    function openCertificateModal(certificateId) {
        const certificate = certificateData.find(c => c.id == certificateId);
        if (!certificate) return;
        
        // Populate modal with certificate data
        document.getElementById('certificate-modal-title').textContent = certificate.title;
        document.getElementById('certificate-modal-image').src = certificate.image;
        document.getElementById('certificate-modal-image').alt = certificate.title;
        document.getElementById('certificate-modal-organization').textContent = certificate.organization;
        document.getElementById('certificate-modal-date').textContent = certificate.date;
        document.getElementById('certificate-modal-link').href = certificate.link;
        
        // Show modal
        certificateModal.classList.remove('hidden');
        certificateModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
    
    // Close modals
    function closeProjectModalFunc() {
        projectModal.classList.add('hidden');
        projectModal.classList.remove('flex');
        document.body.style.overflow = '';
    }
    
    function closeCertificateModalFunc() {
        certificateModal.classList.add('hidden');
        certificateModal.classList.remove('flex');
        document.body.style.overflow = '';
    }
    
    // Event listeners for closing modals
    if (closeProjectModal) {
        closeProjectModal.addEventListener('click', closeProjectModalFunc);
    }
    
    if (closeCertificateModal) {
        closeCertificateModal.addEventListener('click', closeCertificateModalFunc);
    }
    
    // Close modals when clicking outside
    if (projectModal) {
        projectModal.addEventListener('click', function(e) {
            if (e.target === projectModal) {
                closeProjectModalFunc();
            }
        });
    }
    
    if (certificateModal) {
        certificateModal.addEventListener('click', function(e) {
            if (e.target === certificateModal) {
                closeCertificateModalFunc();
            }
        });
    }
    
    // Add event listeners to project buttons
    document.querySelectorAll('.view-project-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const projectId = this.getAttribute('data-project-id');
            openProjectModal(projectId);
        });
    });
    
    // Add event listeners to certification cards
    const certificationCards = document.querySelectorAll('#certifications .modern-card');
    certificationCards.forEach((card, index) => {
        // Add data attribute to certification cards for consistency
        card.setAttribute('data-certificate-id', index + 1);
        
        // Add click event listener
        card.addEventListener('click', function(e) {
            // Prevent default if clicking on a link within the card
            if (e.target.tagName !== 'A') {
                e.preventDefault();
                const certificateId = this.getAttribute('data-certificate-id');
                openCertificateModal(certificateId);
            }
        });
    });
    
    // Lazy loading for images with improved performance
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px'
        });
        
        // Observe images with data-src attribute
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.src = img.dataset.src;
            img.classList.add('loaded');
            img.removeAttribute('data-src');
        });
    }
    
    // Performance optimization: Debounce scroll events
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                // Any scroll-related updates can go here
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Performance optimization: Defer non-critical JavaScript
    window.addEventListener('load', function() {
        // Any non-critical initialization can go here
        console.log('Page fully loaded');
    });
});