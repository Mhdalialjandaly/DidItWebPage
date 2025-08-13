let currentPage = 'home';

        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update navigation
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('onclick') === `showPage('${pageId}')`) {
                    link.classList.add('active');
                }
            });
            
            currentPage = pageId;
            
            // Move footer to the active page
            const footer = document.getElementById('footer');
            const activePage = document.getElementById(pageId);
            activePage.appendChild(footer);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Initialize footer position
        window.addEventListener('DOMContentLoaded', () => {
            const footer = document.getElementById('footer');
            const homePage = document.getElementById('home');
            homePage.appendChild(footer);
        });

        // Add interactive parallax effect to background shapes
        document.addEventListener('mousemove', (e) => {
            const shapes = document.querySelectorAll('.shape');
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.5;
                const xPos = (x - 0.5) * speed * 20;
                const yPos = (y - 0.5) * speed * 20;
                shape.style.transform = `translate(${xPos}px, ${yPos}px)`;
            });
        });

        // Add scroll-based animations
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.bg-shapes');
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        });

        // Add click ripple effect to glass elements
        document.querySelectorAll('.glass').forEach(element => {
            element.addEventListener('click', function(e) {
                const ripple = document.createElement('div');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                    z-index: 1000;
                `;
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Add ripple animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Form submission handling
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Create success message
            const successMsg = document.createElement('div');
            successMsg.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(46, 204, 113, 0.9);
                color: white;
                padding: 20px 40px;
                border-radius: 10px;
                backdrop-filter: blur(20px);
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            `;
            successMsg.textContent = 'Message sent successfully! We\'ll get back to you soon.';
            
            document.body.appendChild(successMsg);
            
            // Remove message after 3 seconds
            setTimeout(() => {
                successMsg.remove();
            }, 3000);
            
            // Reset form
            this.reset();
        });

        // Add fade in animation
        const fadeStyle = document.createElement('style');
        fadeStyle.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            }
        `;
        document.head.appendChild(fadeStyle);

      
          document.addEventListener('DOMContentLoaded', function() {
            const titleTexts = [
                "DIDIT DEVELOPMENTS LIMITED - Innovative IT Solutions",
                "DIDIT DEVELOPMENTS LIMITED - Advanced Technology",
                "DIDIT DEVELOPMENTS LIMITED - Digital Transformation",
                "DIDIT DEVELOPMENTS LIMITED - IT Excellence"
            ];
            let currentIndex = 0;
            let isDeleting = false;
            let text = '';
            let i = 0;
            let typingSpeed = 100;
            let deletingSpeed = 50;
            let pauseBetween = 2000;

            function typeTitle() {
                const currentTitle = titleTexts[currentIndex];
                
                if (isDeleting) {
                    text = currentTitle.substring(0, text.length - 1);
                    document.title = text;
                    
                    if (text === '') {
                        isDeleting = false;
                        currentIndex = (currentIndex + 1) % titleTexts.length;
                        setTimeout(typeTitle, 500);
                    } else {
                        setTimeout(typeTitle, deletingSpeed);
                    }
                } else {
                    text = currentTitle.substring(0, text.length + 1);
                    document.title = text;
                    
                    if (text === currentTitle) {
                        isDeleting = true;
                        setTimeout(typeTitle, pauseBetween);
                    } else {
                        setTimeout(typeTitle, typingSpeed);
                    }
                }
            }

            // Start the typing effect
            typeTitle();
        });
        document.addEventListener('DOMContentLoaded', function() {
            // تأثير عنوان المتصفح
            const titleTexts = [
                "DIDIT DEVELOPMENTS LIMITED - Innovative IT Solutions",
                "DIDIT DEVELOPMENTS LIMITED - Advanced Technology",
                "DIDIT DEVELOPMENTS LIMITED - Digital Transformation",
                "DIDIT DEVELOPMENTS LIMITED - IT Excellence"
            ];
            
            let currentTitleIndex = 0;
            let isDeletingTitle = false;
            let titleText = '';
            
            function typeTitle() {
                const currentTitle = titleTexts[currentTitleIndex];
                
                if (isDeletingTitle) {
                    titleText = currentTitle.substring(0, titleText.length - 1);
                    document.title = titleText;
                    
                    if (titleText === '') {
                        isDeletingTitle = false;
                        currentTitleIndex = (currentTitleIndex + 1) % titleTexts.length;
                        setTimeout(typeTitle, 500);
                    } else {
                        setTimeout(typeTitle, 50);
                    }
                } else {
                    titleText = currentTitle.substring(0, titleText.length + 1);
                    document.title = titleText;
                    
                    if (titleText === currentTitle) {
                        isDeletingTitle = true;
                        setTimeout(typeTitle, 2000);
                    } else {
                        setTimeout(typeTitle, 100);
                    }
                }
            }
            
            // تأثيرات قسم الهيرو
            const heroHeading = document.querySelector('.hero-content h1');
            const heroParagraph = document.querySelector('.hero-content p');
            
            const headingTexts = [
                "Innovative IT Solutions for the Digital Age",
                "Transforming Businesses with Technology",
                "Your Partner in Digital Innovation",
                "Building the Future of Technology"
            ];
            
            const paragraphTexts = [
                "DIDIT DEVELOPMENTS is proud to be opening the door to endless possibilities for a new generation. A generation that is rapidly becoming a part of the global 'Technology Civilization'.",
                "Equipped with high-tech infrastructure, we provide quality services ensuring excellent outcomes for our clients worldwide.",
                "Our mission is to delight our customers, satisfy our employees and be accountable to the community at large.",
                "We envision providing services par excellence in today's highly competitive intensive borderless global IT arena."
            ];
            
            let currentHeadingIndex = 0;
            let currentParagraphIndex = 0;
            let isDeletingHeading = false;
            let isDeletingParagraph = false;
            let headingContent = '';
            let paragraphContent = '';
            
            function typeHeading() {
                const currentText = headingTexts[currentHeadingIndex];
                
                if (isDeletingHeading) {
                    headingContent = currentText.substring(0, headingContent.length - 1);
                } else {
                    headingContent = currentText.substring(0, headingContent.length + 1);
                }
                
                heroHeading.innerHTML = headingContent;
                
                if (!isDeletingHeading && headingContent === currentText) {
                    isDeletingHeading = true;
                    setTimeout(typeHeading, 2000);
                } else if (isDeletingHeading && headingContent === '') {
                    isDeletingHeading = false;
                    currentHeadingIndex = (currentHeadingIndex + 1) % headingTexts.length;
                    setTimeout(typeHeading, 500);
                } else {
                    const speed = isDeletingHeading ? 50 : 100;
                    setTimeout(typeHeading, speed);
                }
            }
            
            function typeParagraph() {
                const currentText = paragraphTexts[currentParagraphIndex];
                
                if (isDeletingParagraph) {
                    paragraphContent = currentText.substring(0, paragraphContent.length - 1);
                } else {
                    paragraphContent = currentText.substring(0, paragraphContent.length + 1);
                }
                
                heroParagraph.innerHTML = paragraphContent;
                
                if (!isDeletingParagraph && paragraphContent === currentText) {
                    isDeletingParagraph = true;
                    setTimeout(typeParagraph, 2500);
                } else if (isDeletingParagraph && paragraphContent === '') {
                    isDeletingParagraph = false;
                    currentParagraphIndex = (currentParagraphIndex + 1) % paragraphTexts.length;
                    setTimeout(typeParagraph, 500);
                } else {
                    const speed = isDeletingParagraph ? 30 : 50;
                    setTimeout(typeParagraph, speed);
                }
            }
            
            // بدء جميع التأثيرات
            typeTitle();
            
            // الانتظار قليلاً قبل بدء تأثيرات الهيرو
            setTimeout(() => {
                typeHeading();
                setTimeout(typeParagraph, 1500);
            }, 1000);
        });
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update active nav link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            
            // Find and activate the clicked link
            const links = document.querySelectorAll('.nav-links a');
            for (let i = 0; i < links.length; i++) {
                if (links[i].getAttribute('onclick').includes(pageId)) {
                    links[i].classList.add('active');
                    break;
                }
            }
            
            // Scroll to top
            window.scrollTo(0, 0);
        }
  
        document.addEventListener('DOMContentLoaded', function() {
    const slides = [
        {
            url: "images/diditsoftwaredevelopment.jpg",
            alt: "DIDIT Software Development"
        },
        {
            url: "images/ai-tech.jpg", 
            alt: "DIDIT AI Solutions"
        },
        {
            url: "images/team-coding.jpg",
            alt: "DIDIT Development Team"
        },
        {
            url: "images/cloud-tech.jpg",
            alt: "DIDIT Cloud Computing"
        },
        {
            url: "images/viglenco.jpg",
            alt: "DIDIT Company Image"
        }
    ];

    const container = document.querySelector('.slideshow-container');
    
    // إنشاء عناصر الصور
    slides.forEach((slide, index) => {
        const img = document.createElement('img');
        img.src = slide.url;
        img.alt = slide.alt;
        img.classList.add('slide');
        if(index === 0) img.classList.add('active');
        container.appendChild(img);
    });

    // وظيفة تغيير الشرائح
    function changeSlide() {
        const images = document.querySelectorAll('.slide');
        let currentIndex = 0;
        
        images.forEach((img, index) => {
            if(img.classList.contains('active')) {
                currentIndex = index;
                img.classList.remove('active');
            }
        });
        
        const nextIndex = (currentIndex + 1) % images.length;
        images[nextIndex].classList.add('active');
    }

    // تغيير الشريحة كل 5 ثوانٍ
    setInterval(changeSlide, 5000);
});

// Animate stats counting
function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');
    
    statValues.forEach(value => {
        const target = parseInt(value.getAttribute('data-count'));
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                clearInterval(timer);
                current = target;
            }
            value.textContent = Math.floor(current);
        }, 16);
    });
}

// Trigger when section is in view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
        }
    });
}, {threshold: 0.5});

observer.observe(document.querySelector('.tech-stats'));

// Team section animation
document.addEventListener('DOMContentLoaded', function() {
    const teamSection = document.querySelector('.team-section');
    const deptCards = document.querySelectorAll('.dept-card');
    const valueItems = document.querySelectorAll('.value-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate department cards
                deptCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 150);
                });
                
                // Animate value items
                valueItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, index * 100 + 300);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, {threshold: 0.1});

    observer.observe(teamSection);
    
    // Set initial styles for animation
    deptCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';
    });
    
    valueItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = 'all 0.5s ease';
    });
});

// Toggle service categories
function toggleCategory(header) {
    const category = header.parentElement;
    const content = header.nextElementSibling;
    const icon = header.querySelector('.toggle-icon');
    
    content.classList.toggle('active');
    icon.textContent = content.classList.contains('active') ? '−' : '+';
    
    // Close other open categories
    if (content.classList.contains('active')) {
        document.querySelectorAll('.category-content').forEach(item => {
            if (item !== content && item.classList.contains('active')) {
                item.classList.remove('active');
                item.previousElementSibling.querySelector('.toggle-icon').textContent = '+';
            }
        });
    }
}

// Animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    const serviceSection = document.querySelector('.projects-services');
    const categories = document.querySelectorAll('.service-category');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                categories.forEach((category, index) => {
                    setTimeout(() => {
                        category.style.opacity = '1';
                        category.style.transform = 'translateY(0)';
                    }, index * 200);
                });
                observer.unobserve(entry.target);
            }
        });
    }, {threshold: 0.1});

    observer.observe(serviceSection);
    
    // Set initial styles for animation
    categories.forEach(category => {
        category.style.opacity = '0';
        category.style.transform = 'translateY(30px)';
        category.style.transition = 'all 0.5s ease';
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const glowingText = document.querySelector('.glowing-text');
    const fullText = glowingText.textContent;
    glowingText.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < fullText.length) {
            glowingText.textContent += fullText.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
        }
    }
    
    // بدء التأثير عندما يكون العنصر مرئيًا
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            typeWriter();
            observer.unobserve(glowingText);
        }
    });
    
    observer.observe(glowingText);
});

document.addEventListener('DOMContentLoaded', function() {
    const portfolioHeader = document.querySelector('.portfolio-header');
    
    // تأثيرات الحركة عند الظهور
    portfolioHeader.style.opacity = '0';
    portfolioHeader.style.transform = 'translateY(30px)';
    portfolioHeader.style.transition = 'all 0.8s ease-out';
    
    setTimeout(() => {
        portfolioHeader.style.opacity = '1';
        portfolioHeader.style.transform = 'translateY(0)';
    }, 300);
    
    // تأثير الكتابة للنص (اختياري)
    const glowText = document.querySelector('.tech-glow-text');
    const fullText = glowText.textContent;
    glowText.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < fullText.length) {
            glowText.textContent += fullText.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
        }
    }
    
    // بدء التأثير عند التمرير إلى العنصر
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            typeWriter();
            observer.unobserve(portfolioHeader);
        }
    }, {threshold: 0.5});
    
    observer.observe(portfolioHeader);
});

