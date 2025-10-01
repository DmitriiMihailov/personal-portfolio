// Current language
let currentLanguage = localStorage.getItem('language') || 'en';

// Get translation value by key path
function getTranslation(keyPath) {
    const keys = keyPath.split('.');
    let translation = translations[currentLanguage];

    keys.forEach(key => {
        translation = translation ? translation[key] : '';
    });

    return translation || '';
}

// Render dynamic sections
function renderSkills() {
    const container = document.getElementById('skills-grid');
    if (!container) return;

    container.innerHTML = '';
    const categories = translations[currentLanguage].skills.categories;

    Object.keys(categories).forEach(key => {
        const category = categories[key];
        const div = document.createElement('div');
        div.className = 'skill-category';

        div.innerHTML = `
            <h3>${category.title}</h3>
            <div class="skill-tags">
                ${category.items.map(item => `<span class="skill-tag">${item}</span>`).join('')}
            </div>
        `;

        container.appendChild(div);
    });
}

function renderExperience() {
    const container = document.getElementById('timeline');
    if (!container) return;

    container.innerHTML = '';
    const items = translations[currentLanguage].experience.items;

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'timeline-item';

        div.innerHTML = `
            <div class="timeline-date">${item.date}</div>
            <div class="timeline-content">
                <h3>${item.title}</h3>
                <p class="timeline-company">${item.company}</p>
                <p>${item.description}</p>
            </div>
        `;

        container.appendChild(div);
    });
}

function renderServices() {
    const container = document.getElementById('services-grid');
    if (!container) return;

    container.innerHTML = '';
    const items = translations[currentLanguage].services.items;

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'service-card';

        div.innerHTML = `
            <div class="service-icon">${item.icon}</div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        `;

        container.appendChild(div);
    });
}

function renderCodeWindow() {
    const codeDisplay = document.getElementById('code-display');
    if (!codeDisplay) return;

    const code = translations[currentLanguage].codeWindow;
    const lines = [];

    for (let i = 1; i <= 11; i++) {
        const line = code[`line${i}`];
        if (line !== undefined) {
            lines.push(line);
        }
    }

    codeDisplay.innerHTML = lines.join('\n');
}

// Apply translations to all elements
function applyTranslations() {
    // Apply simple text translations
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getTranslation(key);

        if (translation) {
            element.textContent = translation;
        }
    });

    // Render dynamic sections
    renderSkills();
    renderExperience();
    renderServices();
    renderCodeWindow();

    // Update language toggle button
    const langButton = document.querySelector('.lang-text');
    if (langButton) {
        langButton.textContent = currentLanguage === 'en' ? 'FR' : 'EN';
    }

    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage;
}

// Toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
    localStorage.setItem('language', currentLanguage);
    applyTranslations();
}

// Theme management
let currentTheme = localStorage.getItem('theme') || 'light';

function applyTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    applyTheme();
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const mobileToggle = document.querySelector('.mobile-toggle');

    navMenu.classList.toggle('active');
    mobileToggle.classList.toggle('active');
}


// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    // Apply saved theme and initial translations
    applyTheme();
    applyTranslations();

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            const navMenu = document.querySelector('.nav-menu');
            const mobileToggle = document.querySelector('.mobile-toggle');

            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    });

    // Add scroll effect to header
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Add animation to sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add download CV functionality
    const downloadBtn = document.querySelector('.btn-secondary[download]');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // Use existing PDF file
            const cvUrl = 'CV_Dmitrii_Mihailov_fr.pdf';

            // Create a temporary link and trigger download
            const link = document.createElement('a');
            link.href = cvUrl;
            link.download = `CV_Dmitrii_Mihailov_${currentLanguage}.pdf`;

            // Check if file exists, otherwise show message
            fetch(cvUrl, { method: 'HEAD' })
                .then(response => {
                    if (response.ok) {
                        link.click();
                    } else {
                        alert(translations[currentLanguage].contact.alerts.cvUnavailable);
                    }
                })
                .catch(() => {
                    alert(translations[currentLanguage].contact.alerts.cvUnavailable);
                });
        });
    }
});