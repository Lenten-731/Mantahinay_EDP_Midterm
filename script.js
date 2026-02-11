// ===== Event-Driven Portfolio Website JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all event-driven features
    initParallax();
    initSidebar();
    initThemeToggle();
    initVideoPlayer();
    initRevealAnimations();
    initProjectHover();
    initSkillBars();
    initStatsCounter();
    initContactForm();
    initScrollToTop();
    initKeyboardNavigation();
    initScrollIndicator();
});

// ===== Parallax Effect (Scroll Events) =====
function initParallax() {
    const heroBg = document.getElementById('heroBg');
    const hero = document.querySelector('.hero');
    
    if (!heroBg || !hero) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const heroHeight = hero.offsetHeight;
                
                if (scrolled < heroHeight) {
                    // Parallax effect: move background at half the scroll speed
                    heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
                
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Add parallax to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.transition = `transform 0.3s ease ${index * 0.05}s`;
    });
}

// ===== Sidebar Navigation (Click Events) =====
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!sidebar || !hamburger) return;
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
    
    // Toggle sidebar on hamburger click
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
    });
    
    // Close sidebar on overlay click
    overlay.addEventListener('click', closeSidebar);
    
    // Close sidebar on nav link click
    navLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
    });
    
    // Click outside sidebar to close
    document.addEventListener('click', (e) => {
        if (sidebar.classList.contains('active') && 
            !sidebar.contains(e.target) && 
            !hamburger.contains(e.target)) {
            closeSidebar();
        }
    });
    
    function toggleSidebar() {
        sidebar.classList.toggle('active');
        hamburger.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
    }
    
    function closeSidebar() {
        sidebar.classList.remove('active');
        hamburger.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Handle sidebar on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            closeSidebar();
        }
    });
}

// ===== Theme Toggle (Click Events) =====
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    if (!themeToggle) return;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add theme change animation
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    });
    
    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }
}

// ===== Video Player (IntersectionObserver + Click Events) =====
function initVideoPlayer() {
    const video = document.getElementById('featuredVideo');
    const overlay = document.getElementById('videoOverlay');
    const playBtn = document.getElementById('playButton');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const progressBar = document.getElementById('progressBar');
    const videoProgress = document.getElementById('videoProgress');
    const timeDisplay = document.getElementById('timeDisplay');
    const muteBtn = document.getElementById('muteBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    
    if (!video) return;
    
    let isPlaying = false;
    
    // Intersection Observer for auto play/pause
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Video is visible - auto play
                if (!isPlaying) {
                    video.play().catch(() => {});
                }
            } else {
                // Video is not visible - pause
                if (isPlaying) {
                    video.pause();
                }
            }
        });
    }, { threshold: 0.5 });
    
    videoObserver.observe(video);
    
    // Click events for play/pause
    const togglePlay = () => {
        if (video.paused) {
            video.play();
            isPlaying = true;
            overlay.classList.add('hidden');
        } else {
            video.pause();
            isPlaying = false;
            overlay.classList.remove('hidden');
        }
        updatePlayPauseButton();
    };
    
    overlay?.addEventListener('click', togglePlay);
    playBtn?.addEventListener('click', togglePlay);
    playPauseBtn?.addEventListener('click', togglePlay);
    
    video.addEventListener('click', togglePlay);
    
    // Video progress update
    video.addEventListener('timeupdate', () => {
        const progress = (video.currentTime / video.duration) * 100;
        if (videoProgress) {
            videoProgress.style.width = `${progress}%`;
        }
        updateTimeDisplay();
    });
    
    // Click on progress bar to seek
    progressBar?.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        video.currentTime = pos * video.duration;
    });
    
    // Video ended
    video.addEventListener('ended', () => {
        overlay?.classList.remove('hidden');
        isPlaying = false;
        updatePlayPauseButton();
    });
    
    // Mute/Unmute
    muteBtn?.addEventListener('click', () => {
        video.muted = !video.muted;
        muteBtn.querySelector('.control-icon').textContent = video.muted ? '🔇' : '🔊';
    });
    
    // Volume control
    volumeSlider?.addEventListener('input', (e) => {
        video.volume = e.target.value;
    });
    
    // Update play/pause button icon
    function updatePlayPauseButton() {
        const icon = playPauseBtn?.querySelector('.control-icon');
        if (icon) {
            icon.textContent = video.paused ? '▶' : '⏸';
        }
    }
    
    // Update time display
    function updateTimeDisplay() {
        if (!timeDisplay) return;
        const current = formatTime(video.currentTime);
        const duration = formatTime(video.duration || 0);
        timeDisplay.textContent = `${current} / ${duration}`;
    }
    
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// ===== Reveal Animations (IntersectionObserver) =====
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if (!revealElements.length) return;
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
}

// ===== Project Hover Effects (Mouse Events) =====
function initProjectHover() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.zIndex = '1';
        });
    });
    
    // Add magnetic effect to project cards
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ===== Skill Bars Animation (IntersectionObserver) =====
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    if (!skillItems.length) return;
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.skill-progress');
                progressBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = `${width}%`;
                });
            }
        });
    }, { threshold: 0.5 });
    
    skillItems.forEach(item => skillObserver.observe(item));
}

// ===== Stats Counter Animation (IntersectionObserver) =====
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    if (!stats.length) return;
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => statsObserver.observe(stat));
    
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const duration = 2000;
        const stepTime = duration / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, stepTime);
    }
}

// ===== Contact Form (Form Events) =====
function initContactForm() {
    const form = document.getElementById('contactForm');
    const formGroups = document.querySelectorAll('.form-group');
    
    if (!form) return;
    
    // Input focus effects
    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea');
        const label = group.querySelector('label');
        
        if (!input || !label) return;
        
        input.addEventListener('focus', () => {
            label.classList.add('active');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                label.classList.remove('active');
            }
        });
        
        // Check if input has value on load
        if (input.value) {
            label.classList.add('active');
        }
    });
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('span').textContent;
        
        // Simulate form submission
        submitBtn.querySelector('span').textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // Show success message
            submitBtn.querySelector('span').textContent = 'Message Sent! ✓';
            submitBtn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
            
            // Reset form
            form.reset();
            
            setTimeout(() => {
                submitBtn.querySelector('span').textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 2000);
        }, 1500);
    });
}

// ===== Scroll to Top (Scroll Events) =====
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) return;
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Keyboard Navigation (Keyboard Events) =====
function initKeyboardNavigation() {
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.getElementById('hamburger');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // ESC key to close sidebar
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (sidebar?.classList.contains('active')) {
                sidebar.classList.remove('active');
                hamburger?.classList.remove('active');
                document.body.style.overflow = '';
                
                const overlay = document.querySelector('.sidebar-overlay');
                overlay?.classList.remove('active');
            }
        }
    });
    
    // Arrow key navigation between sections
    document.addEventListener('keydown', (e) => {
        // Only if not typing in an input
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
        
        const currentSection = [...sections].find(section => {
            const rect = section.getBoundingClientRect();
            return rect.top >= 0 && rect.top < window.innerHeight / 2;
        });
        
        const currentIndex = currentSection ? [...sections].indexOf(currentSection) : 0;
        
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            const nextIndex = Math.min(currentIndex + 1, sections.length - 1);
            sections[nextIndex]?.scrollIntoView({ behavior: 'smooth' });
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            const prevIndex = Math.max(currentIndex - 1, 0);
            sections[prevIndex]?.scrollIntoView({ behavior: 'smooth' });
        } else if (e.key === 'Home') {
            e.preventDefault();
            document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
        } else if (e.key === 'End') {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
    });
    
    // Keyboard shortcuts for sidebar navigation
    document.addEventListener('keydown', (e) => {
        if (e.altKey && !e.ctrlKey && !e.shiftKey) {
            const key = e.key.toLowerCase();
            const navIndex = ['h', 'a', 'p', 'v', 's', 'c'].indexOf(key);
            
            if (navIndex !== -1 && navIndex < navLinks.length) {
                e.preventDefault();
                navLinks[navIndex].click();
            }
        }
    });
}

// ===== Scroll Indicator Animation =====
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (!scrollIndicator) return;
    
    // Hide scroll indicator when user scrolls down
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        
        if (scrollTop > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
        
        lastScrollTop = scrollTop;
    });
}

// ===== CTA Button Event =====
document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('ctaButton');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            document.getElementById('projects')?.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
        
        ctaButton.addEventListener('mouseenter', () => {
            ctaButton.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        ctaButton.addEventListener('mouseleave', () => {
            ctaButton.style.transform = '';
        });
    }
});

// ===== Smooth Scroll for Navigation Links =====
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===== Loading Animation =====
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Skill Icons Hover Effect =====
document.addEventListener('DOMContentLoaded', () => {
    const skillIcons = document.querySelectorAll('.skill-icon');
    
    skillIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = '';
        });
        
        icon.addEventListener('mousemove', (e) => {
            const rect = icon.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            icon.style.setProperty('--mouse-x', `${x}px`);
            icon.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});

// ===== Social Links Hover Effect =====
document.addEventListener('DOMContentLoaded', () => {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-5px) rotate(360deg)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = '';
        });
    });
});

// ===== Resize Handler =====
window.addEventListener('resize', () => {
    // Close sidebar on resize to desktop
    if (window.innerWidth > 1024) {
        const sidebar = document.getElementById('sidebar');
        const hamburger = document.getElementById('hamburger');
        
        if (sidebar?.classList.contains('active')) {
            sidebar.classList.remove('active');
            hamburger?.classList.remove('active');
            document.body.style.overflow = '';
            
            const overlay = document.querySelector('.sidebar-overlay');
            overlay?.classList.remove('active');
        }
    }
});

// ===== Print Styles Helper =====
window.addEventListener('beforeprint', () => {
    // Remove animations for print
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
});

