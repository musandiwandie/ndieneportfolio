
    // DOM Elements
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('contactForm');
    const projectCards = document.querySelectorAll('.showcase-card');
    const projectModal = document.getElementById('projectModal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalTitle = document.getElementById('modalProjectTitle');
    const modalDescription = document.getElementById('modalProjectDescription');
    const modalTechStack = document.getElementById('modalTechStack');
    let liveDemoBtn = document.getElementById('liveDemoBtn');
    let viewCodeBtn = document.getElementById('viewCodeBtn');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Project Data - Fixed to match data-project attributes
    const projects = {
        Calculator: {
            title: "Calculator",
            description: "<p>A responsive and intuitive calculator built to perform essential arithmetic operations with clarity and precision.</p><p><strong>Features:</strong></p><ul><li>Clean, grid-based keypad layout</li><li>Basic operations (+, –, ×, ÷) and decimal support</li><li>Clear (C) and All Clear (AC) functions</li><li>Real-time calculation display</li><li>Mobile-friendly and accessible design</li></ul><p>This project demonstrates my ability to build functional, user-centered tools with clean front-end logic.</p>",
            tech: ["HTML5", "CSS3", "JavaScript", "Mathematics"],
            liveDemo: "https://ndiene-calculator-fa579e.netlify.app/",
            codeLink: "#"
        },

        capacity: {
            title: "Capacity Electrical",
            description:" <p>A professional business website for Capacity Electrical, designed to showcase services and generate client leads.</p><p><strong>Features:</strong></p><ul><li>Service and project portfolio galleries</li><li>Customer testimonials and reviews</li><li>Contact form and click-to-call functionality</li><li>Fully responsive and SEO-optimized</li><li>Fast loading and clean navigation</li></ul><p>This website highlights my skill in creating effective digital presence for local businesses.</p>",
            tech: ["HTML5", "CSS3", "JavaScript"],
            liveDemo: "https://capacityelectricalptyltd.com/",
            codeLink: "#"
        },

        watch: {
            title: "Watch",
            description: "<p>A real-time digital clock displaying hours, minutes, seconds and the current day in a modern interface.</p><p><strong>Features:</strong></p><ul> <li>Live updating time with HH:MM:SS format</li><li>Dynamic day-of-the-week display</li><li>Clean, minimal, and readable design</li<li>JavaScript-driven real-time updates</li><li>Cross-device responsive layout</li</ul<p>This project showcases my ability to create simple yet precise real-time applications.</p>",
            tech: ["HTML5", "CSS3", "JavaScript"],
            liveDemo: "https://watch-creponne-7c2b37.netlify.app/",
            codeLink: "#"
        },
        resturent: {
            title: "Resturent",
            description: "<p>A fully functional restaurant website with integrated food ordering and table reservation systems.</p><p><strong>Features:</strong></p><ul><li>Online food menu with ordering functionality</li><li>Table reservation system with date/time selection</li><li>Customer reviews and photo gallery</li><li>Responsive design for mobile and desktop</li><li>Secure checkout and booking confirmation.</li></ul><p> This project demonstrates my full-stack capabilities in building commerce-driven websites.</p>",
            tech: ["HTML5", "CSS3", "JavaScript"],
            liveDemo: "https://goldenfork-resturent-5b4d22.netlify.app/",
            codeLink: "#"
        }
    };

    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
            
            // Update active nav link
            navLinkItems.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Contact Form Submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        alert(`Thank you, ${name}! Your message has been sent successfully. I'll get back to you at ${email} as soon as possible.`);
        
        // Reset the form
        contactForm.reset();
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinkItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Tab Switching Functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Show corresponding tab content
            const tabId = button.getAttribute('data-tab');
            const tabContent = document.getElementById(`${tabId}-tab`);
            if (tabContent) {
                tabContent.classList.add('active');
            }
        });
    });
    
    // Function to open project modal
    function openProjectModal(projectId) {
        const project = projects[projectId];
        
        if (!project) {
            console.error(`Project not found: ${projectId}`);
            return;
        }
        
        // Update modal content
        modalTitle.textContent = project.title;
        modalDescription.innerHTML = project.description;
        
        // Clear and update tech stack
        modalTechStack.innerHTML = '';
        project.tech.forEach(tech => {
            const techTag = document.createElement('span');
            techTag.className = 'tech-tag';
            techTag.textContent = tech;
            techTag.style = 'display: inline-block; background-color: rgba(108, 99, 255, 0.1); color: var(--secondary-color); padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.8rem; margin-right: 0.5rem; margin-bottom: 0.5rem;';
            modalTechStack.appendChild(techTag);
        });
        
       
        // Remove existing event listeners by cloning and replacing
        const modalButtonsContainer = document.querySelector('.modal-buttons');
        const newLiveDemoBtn = liveDemoBtn.cloneNode(true);
        const newViewCodeBtn = viewCodeBtn.cloneNode(true);
        
        // Update button properties
        newLiveDemoBtn.href = project.liveDemo;
        newViewCodeBtn.href = project.codeLink;
        
        // Show/hide buttons based on link availability
        newLiveDemoBtn.style.display = project.liveDemo && project.liveDemo !== "#" ? 'inline-block' : 'none';
        newViewCodeBtn.style.display = project.codeLink && project.codeLink !== "#" ? 'inline-block' : 'none';
        
        // Replace buttons
        liveDemoBtn.parentNode.replaceChild(newLiveDemoBtn, liveDemoBtn);
        viewCodeBtn.parentNode.replaceChild(newViewCodeBtn, viewCodeBtn);
        
        // Update references
        liveDemoBtn = document.getElementById('liveDemoBtn');
        viewCodeBtn = document.getElementById('viewCodeBtn');
        
        // Add fresh event listeners
        liveDemoBtn.addEventListener('click', function(e) {
            if (project.liveDemo && project.liveDemo !== "#") {
                e.preventDefault();
                window.open(project.liveDemo, '_blank');
            }
        });
        
        viewCodeBtn.addEventListener('click', function(e) {
            if (project.codeLink && project.codeLink !== "#") {
                e.preventDefault();
                window.open(project.codeLink, '_blank');
            }
        });
        
        // Show modal
        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Project Card Click Handler - SIMPLIFIED
    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't prevent card click if clicking on the card itself
            const projectId = card.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });
    
    // Add click handlers for "View Details" links - PREVENT DEFAULT
    document.querySelectorAll('.card-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation(); // Prevent the card click event from firing
            const card = this.closest('.showcase-card');
            const projectId = card.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });
    
    // Close Modal
    closeModalBtn.addEventListener('click', () => {
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) {
            projectModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });