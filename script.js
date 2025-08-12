// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(26, 26, 26, 0.98)';
        header.style.borderBottom = '1px solid rgba(196, 30, 58, 0.4)';
    } else {
        header.style.background = 'rgba(26, 26, 26, 0.95)';
        header.style.borderBottom = '1px solid rgba(196, 30, 58, 0.2)';
    }
});

// Parallax effect for particles
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {
        const speed = 0.5 + (index * 0.1);
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Fade in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Add stagger effect for list items
            if (entry.target.classList.contains('book-features')) {
                const items = entry.target.querySelectorAll('li');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 100);
                });
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease';
    observer.observe(el);
});

// Book features animation
document.querySelectorAll('.book-features').forEach(features => {
    const items = features.querySelectorAll('li');
    items.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.5s ease';
    });
});

// Простой 3D эффект для книг
document.querySelectorAll('.book-3d-simple').forEach(book => {
    book.addEventListener('mouseenter', function() {
        this.style.transform = 'rotateY(-30deg) rotateX(8deg) scale(1.02)';
    });
    
    book.addEventListener('mouseleave', function() {
        this.style.transform = 'rotateY(-25deg) rotateX(5deg) scale(1)';
    });
});
});

// Add book flip animation
const style = document.createElement('style');
style.textContent = `
    @keyframes bookFlip {
        0% { transform: rotateY(0deg); }
        50% { transform: rotateY(90deg) scale(1.1); }
        100% { transform: rotateY(0deg); }
    }
`;
document.head.appendChild(style);

// Google API Configuration
const GOOGLE_CLIENT_ID = 'YOUR_CLIENT_ID.apps.googleusercontent.com'; // Замените на ваш Client ID
const GOOGLE_DRIVE_FOLDER_ID = '1jAgtRAcBegYK3uk-YBiliLc0rGOTA-N3';
const GOOGLE_DRIVE_FOLDER_URL = `https://drive.google.com/drive/folders/${GOOGLE_DRIVE_FOLDER_ID}`;

// Google API Initialization
function initializeGoogleAuth() {
    gapi.load('auth2', function() {
        gapi.auth2.init({
            client_id: GOOGLE_CLIENT_ID,
            scope: 'email profile'
        }).then(function() {
            console.log('✅ Google Auth инициализирован');
            updateAuthButton();
        }).catch(function(error) {
            console.error('❌ Ошибка инициализации Google Auth:', error);
            showGoogleAPIError();
        });
    });
}

// Update auth button based on API availability
function updateAuthButton() {
    const button = document.querySelector('.google-btn');
    if (GOOGLE_CLIENT_ID === 'YOUR_CLIENT_ID.apps.googleusercontent.com') {
        button.innerHTML = `
            <i class="fas fa-cog"></i>
            <span>Настройка Google Auth требуется</span>
        `;
        button.onclick = showSetupInstructions;
    }
}

// Real Google Sign-In Function
async function signInWithGoogle() {
    try {
        const loading = document.getElementById('loading');
        const button = document.querySelector('.google-btn');
        
        // Button loading state
        button.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            <span>Авторизация...</span>
        `;
        button.disabled = true;
        loading.style.display = 'block';

        // Check if Google API is initialized
        if (!window.gapi || !gapi.auth2) {
            throw new Error('Google API не загружен');
        }

        // Get auth instance
        const authInstance = gapi.auth2.getAuthInstance();
        
        if (!authInstance) {
            throw new Error('Google Auth не инициализирован');
        }

        // Perform sign in
        const user = await authInstance.signIn();
        
        // Get user profile
        const profile = user.getBasicProfile();
        const userEmail = profile.getEmail();
        const userName = profile.getName();
        const userImage = profile.getImageUrl();
        
        console.log('✅ Пользователь авторизован:', userName, userEmail);
        
        // Save user data
        await saveUserData({
            email: userEmail,
            name: userName,
            image: userImage,
            timestamp: new Date().toISOString(),
            source: 'carnivore-books-website'
        });
        
        // Show success and resources
        showSuccessAndResources(userName, userEmail);
        
        // Track successful auth
        trackEvent('successful_google_auth', {
            email: userEmail,
            name: userName
        });
        
    } catch (error) {
        console.error('❌ Ошибка авторизации:', error);
        showAuthError(error.message);
    } finally {
        document.getElementById('loading').style.display = 'none';
    }
}

// Save user data
async function saveUserData(userData) {
    try {
        // Save locally
        localStorage.setItem('carnivore_user', JSON.stringify(userData));
        
        // Send to Google Sheets (if configured)
        if (window.GOOGLE_SHEETS_URL) {
            await sendToGoogleSheets(userData);
        }
        
        // Send welcome email (if EmailJS configured)
        if (window.emailjs && window.EMAILJS_CONFIG) {
            await sendWelcomeEmail(userData.email, userData.name);
        }
        
        console.log('💾 Данные пользователя сохранены:', userData);
        
    } catch (error) {
        console.error('❌ Ошибка сохранения данных:', error);
    }
}

// Show success dialog with real Google Drive links
function showSuccessAndResources(userName, userEmail) {
    loading.style.display = 'none';
    
    // Success notification with confetti effect
    createConfetti();
    
    // Enhanced success message with real Drive links
    const successDialog = document.createElement('div');
    successDialog.className = 'success-dialog';
    successDialog.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle success-icon"></i>
            <h3>🎉 Добро пожаловать, ${userName}!</h3>
            <p>Ваши бесплатные ресурсы готовы к скачиванию:</p>
            
            <div class="resources-links">
                <a href="${GOOGLE_DRIVE_FOLDER_URL}" target="_blank" class="resource-link main-link">
                    <i class="fab fa-google-drive"></i>
                    Открыть папку с ресурсами в Google Drive
                    <i class="fas fa-external-link-alt"></i>
                </a>
                
                <div class="individual-resources">
                    <a href="#" onclick="openDriveResource('meal-plan')" class="resource-link">
                        <i class="fas fa-calendar-alt"></i>
                        7-дневный план питания
                    </a>
                    <a href="#" onclick="openDriveResource('recipes')" class="resource-link">
                        <i class="fas fa-utensils"></i>
                        Сборник рецептов (10 рецептов)
                    </a>
                    <a href="#" onclick="openDriveResource('guide')" class="resource-link">
                        <i class="fas fa-book-open"></i>
                        Гайд для начинающих
                    </a>
                </div>
            </div>
            
            <div class="email-confirmation">
                <i class="fas fa-envelope"></i>
                <p>Ссылки также отправлены на <strong>${userEmail}</strong></p>
            </div>
            
            <button onclick="closeSuccessDialog()" class="close-dialog-btn">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    document.body.appendChild(successDialog);
    
    // Update main auth section
    updateAuthSectionAfterLogin(userName, userEmail);
}

// Create confetti effect
function createConfetti() {
    const colors = ['#c41e3a', '#ff6b35', '#ffaa00', '#4caf50', '#2196f3'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            top: -10px;
            left: ${Math.random() * 100}%;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            z-index: 10000;
            pointer-events: none;
            animation: confettiFall 3s linear forwards;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    .success-dialog {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease;
    }
    
    .success-content {
        background: linear-gradient(135deg, #1a1a1a, #2d1810);
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        color: white;
        max-width: 500px;
        position: relative;
        border: 2px solid #c41e3a;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }
    
    .success-icon {
        font-size: 4rem;
        color: #4caf50;
        margin-bottom: 20px;
        animation: checkBounce 0.6s ease;
    }
    
    .success-content h3 {
        margin-bottom: 20px;
        color: #c41e3a;
    }
    
    .success-content ul {
        text-align: left;
        margin: 20px 0;
        list-style: none;
    }
    
    .success-content li {
        padding: 8px 0;
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .success-content li i {
        color: #4caf50;
    }
    
    .close-dialog-btn {
        position: absolute;
        top: 15px;
        right: 15px;
        background: none;
        border: none;
        color: #c41e3a;
        font-size: 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .close-dialog-btn:hover {
        transform: scale(1.1);
        color: #ff6b35;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes checkBounce {
        0% { transform: scale(0); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(confettiStyle);

function closeSuccessDialog() {
    const dialog = document.querySelector('.success-dialog');
    if (dialog) {
        dialog.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            dialog.remove();
        }, 300);
    }
}

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(fadeOutStyle);

function showDownloadLinks() {
    const authSection = document.querySelector('.auth-section');
    const downloadHtml = `
        <div class="auth-container fade-in">
            <h2 class="auth-title">
                <i class="fas fa-check-circle pulse-icon" style="color: #4caf50;"></i>
                Your FREE Resources Are Ready!
            </h2>
            <p class="auth-subtitle">Thank you for joining! Download and start your carnivore journey today.</p>
            <div style="display: flex; flex-direction: column; gap: 20px; max-width: 400px; margin: 0 auto;">
                <a href="#" class="cta-button glow-button" onclick="downloadResource(1)">
                    <i class="fas fa-calendar-alt bounce"></i>
                    Download 7-Day Meal Plan
                    <div class="button-shine"></div>
                </a>
                <a href="#" class="cta-button glow-button" onclick="downloadResource(2)">
                    <i class="fas fa-utensils bounce"></i>
                    Download Recipe Sampler  
                    <div class="button-shine"></div>
                </a>
                <a href="#" class="cta-button glow-button" onclick="downloadResource(3)">
                    <i class="fas fa-book-open bounce"></i>
                    Download Beginner's Guide
                    <div class="button-shine"></div>
                </a>
            </div>
            <p class="security-note">
                <i class="fas fa-envelope"></i>
                Links also sent to your email for convenience
            </p>
            <div class="purchase-note">
                <p>
                    <i class="fas fa-lightbulb"></i>
                    <strong>Want the complete books?</strong> Get the full versions with all recipes, detailed plans, and advanced strategies on Amazon above! 
                    <i class="fas fa-arrow-up"></i>
                </p>
            </div>
        </div>
    `;
    authSection.innerHTML = downloadHtml;
}

function downloadResource(resourceNumber) {
    const resourceNames = {
        1: '7-Day Carnivore Meal Plan',
        2: 'Recipe Sampler (10 Recipes)', 
        3: 'Beginner\'s Success Guide'
    };
    
    // Enhanced download notification
    const notification = document.createElement('div');
    notification.className = 'download-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-download notification-icon"></i>
            <p>📥 Downloading: "${resourceNames[resourceNumber]}"</p>
            <p><small>File will be saved to your Downloads folder</small></p>
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
    
    // Track download
    trackEvent('resource_download', resourceNumber);
    console.log(`Downloading resource ${resourceNumber}: ${resourceNames[resourceNumber]}`);
}

// Add notification styles
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    .download-notification {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #4caf50, #45a049);
        color: white;
        padding: 20px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 2.5s forwards;
    }
    
    .notification-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
    }
    
    .notification-icon {
        font-size: 2rem;
        margin-bottom: 10px;
        animation: bounce 1s infinite;
    }
    
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyle);

// Enhanced button interactions
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    button.addEventListener('click', function(e) {
        // Click ripple effect
        const ripple = document.createElement('span');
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
            background: rgba(255,255,255,0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Testimonial hover effects
document.querySelectorAll('.testimonial').forEach(testimonial => {
    testimonial.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.borderColor = '#c41e3a';
    });
    
    testimonial.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.borderColor = 'rgba(255,255,255,0.1)';
    });
});

// Analytics simulation with enhanced tracking
function trackEvent(eventName, resourceId = null) {
    const timestamp = new Date().toISOString();
    console.log(`📊 Event tracked: ${eventName}`, {
        resource: resourceId,
        timestamp: timestamp,
        page: window.location.pathname,
        userAgent: navigator.userAgent.substring(0, 50) + '...'
    });
    
    // In real implementation, this would be Google Analytics code
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, {
            'custom_parameter': resourceId,
            'event_category': 'user_interaction'
        });
    }
}

// Track page sections views
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            trackEvent('section_view', sectionId);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('[id^="book-"], #download, #testimonials').forEach(section => {
    sectionObserver.observe(section);
});

// Amazon link tracking with enhanced data
document.querySelectorAll('.cta-amazon, .amazon-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        const bookTitle = this.textContent.trim();
        const amazonUrl = this.href;
        const bookPrice = bookTitle.match(/\$[\d.]+/)?.[0] || 'Unknown';
        
        trackEvent('amazon_click', {
            title: bookTitle,
            price: bookPrice,
            url: amazonUrl
        });
        
        console.log(`🛒 Amazon purchase intent:`, {
            book: bookTitle,
            price: bookPrice,
            timestamp: new Date().toISOString()
        });
        
        // Add click animation
        this.style.animation = 'buttonPulse 0.3s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 300);
    });
});

// Add button pulse animation
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes buttonPulse {
        0% { transform: scale(1); }
        50% { transform: scale(0.95); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(pulseStyle);

// Performance optimization: Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.filter = 'blur(0)';
                img.style.opacity = '1';
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('.book-cover').forEach(img => {
        img.style.filter = 'blur(5px)';
        img.style.opacity = '0.7';
        img.style.transition = 'filter 0.5s ease, opacity 0.5s ease';
        imageObserver.observe(img);
    });
}

// Add interactive cursor effect
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) {
        const newCursor = document.createElement('div');
        newCursor.className = 'custom-cursor';
        newCursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: rgba(196, 30, 58, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(newCursor);
    }
    
    const cursorElement = document.querySelector('.custom-cursor');
    cursorElement.style.left = e.clientX - 10 + 'px';
    cursorElement.style.top = e.clientY - 10 + 'px';
});

// Cursor hover effects
document.querySelectorAll('a, button, .book-3d').forEach(element => {
    element.addEventListener('mouseenter', () => {
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            cursor.style.transform = 'scale(2)';
            cursor.style.background = 'rgba(255, 107, 53, 0.5)';
        }
    });
    
    element.addEventListener('mouseleave', () => {
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'rgba(196, 30, 58, 0.3)';
        }
    });
});

// GDPR Cookie Banner Management
function showCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (!localStorage.getItem('cookieConsent')) {
        setTimeout(() => {
            banner.classList.add('show');
        }, 2000);
    }
}

function acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('analyticsEnabled', 'true');
    localStorage.setItem('marketingEnabled', 'true');
    hideCookieBanner();
    
    // Enable tracking
    enableAnalytics();
    enableMarketing();
    
    console.log('📊 All cookies accepted');
    trackEvent('cookie_consent', 'accepted_all');
}

function showCookieSettings() {
    document.getElementById('cookie-settings-modal').style.display = 'flex';
}

function closeCookieSettings() {
    document.getElementById('cookie-settings-modal').style.display = 'none';
}

function saveCookiePreferences() {
    const analyticsEnabled = document.getElementById('analytics-cookies').checked;
    const marketingEnabled = document.getElementById('marketing-cookies').checked;
    
    localStorage.setItem('cookieConsent', 'custom');
    localStorage.setItem('analyticsEnabled', analyticsEnabled.toString());
    localStorage.setItem('marketingEnabled', marketingEnabled.toString());
    
    hideCookieBanner();
    closeCookieSettings();
    
    // Apply preferences
    if (analyticsEnabled) {
        enableAnalytics();
    }
    if (marketingEnabled) {
        enableMarketing();
    }
    
    console.log('📊 Cookie preferences saved:', {
        analytics: analyticsEnabled,
        marketing: marketingEnabled
    });
    
    trackEvent('cookie_consent', 'custom_settings');
}

function hideCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    banner.classList.remove('show');
}

function enableAnalytics() {
    // Here you would enable Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
            'analytics_storage': 'granted'
        });
    }
    console.log('📈 Analytics enabled');
}

function enableMarketing() {
    // Here you would enable marketing pixels
    if (typeof gtag !== 'undefined') {
        gtag('consent', 'update', {
            'ad_storage': 'granted',
            'ad_user_data': 'granted',
            'ad_personalization': 'granted'
        });
    }
    console.log('📢 Marketing cookies enabled');
}

// Additional functions for Google Drive integration
function openDriveResource(resourceType) {
    const baseUrl = GOOGLE_DRIVE_FOLDER_URL;
    
    // Open the main folder - users can navigate to specific files
    window.open(baseUrl, '_blank');
    
    // Track which resource was accessed
    trackEvent('resource_access', resourceType);
    console.log(`📁 Открываем ресурс: ${resourceType}`);
}

// Update auth section after successful login
function updateAuthSectionAfterLogin(userName, userEmail) {
    const authSection = document.querySelector('.auth-section');
    if (authSection) {
        authSection.innerHTML = `
            <div class="auth-container fade-in">
                <h2 class="auth-title">
                    <i class="fas fa-check-circle pulse-icon" style="color: #4caf50;"></i>
                    Добро пожаловать, ${userName}!
                </h2>
                <p class="auth-subtitle">
                    Ваши бесплатные ресурсы готовы. Нажмите на кнопки ниже для доступа к материалам.
                </p>
                
                <div class="logged-in-resources">
                    <a href="${GOOGLE_DRIVE_FOLDER_URL}" target="_blank" class="cta-button glow-button">
                        <i class="fab fa-google-drive bounce"></i>
                        Открыть папку с ресурсами
                        <div class="button-shine"></div>
                    </a>
                    
                    <div class="user-info">
                        <i class="fas fa-user-check"></i>
                        Вход выполнен как: ${userEmail}
                    </div>
                </div>
                
                <div class="purchase-note">
                    <p>
                        <i class="fas fa-lightbulb"></i>
                        <strong>Хотите полные книги?</strong> Получите полные версии со всеми рецептами и планами на Amazon выше! 
                        <i class="fas fa-arrow-up"></i>
                    </p>
                </div>
            </div>
        `;
    }
}

// Show auth error
function showAuthError(errorMessage) {
    const button = document.querySelector('.google-btn');
    button.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <span>Попробовать снова</span>
    `;
    button.disabled = false;
    
    // Show error message
    const errorDialog = document.createElement('div');
    errorDialog.className = 'error-dialog';
    errorDialog.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-triangle error-icon"></i>
            <h3>Ошибка авторизации</h3>
            <p>${errorMessage}</p>
            <p>Попробуйте еще раз или обновите страницу.</p>
            <button onclick="closeErrorDialog()" class="close-dialog-btn">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    document.body.appendChild(errorDialog);
    
    setTimeout(() => {
        if (document.querySelector('.error-dialog')) {
            closeErrorDialog();
        }
    }, 5000);
}

// Close error dialog
function closeErrorDialog() {
    const dialog = document.querySelector('.error-dialog');
    if (dialog) {
        dialog.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => dialog.remove(), 300);
    }
}

// Show Google API error
function showGoogleAPIError() {
    const button = document.querySelector('.google-btn');
    button.innerHTML = `
        <i class="fas fa-cog"></i>
        <span>Настройка Google API требуется</span>
    `;
    button.onclick = showSetupInstructions;
}

// Show setup instructions
function showSetupInstructions() {
    const setupDialog = document.createElement('div');
    setupDialog.className = 'setup-dialog';
    setupDialog.innerHTML = `
        <div class="setup-content">
            <i class="fas fa-cog setup-icon"></i>
            <h3>🔧 Настройка Google OAuth</h3>
            <p>Для работы с авторизацией Google нужно настроить API ключи:</p>
            <ol>
                <li>Перейдите в <a href="https://console.cloud.google.com/" target="_blank">Google Cloud Console</a></li>
                <li>Создайте новый проект</li>
                <li>Включите Google Identity API</li>
                <li>Создайте OAuth 2.0 Client ID</li>
                <li>Замените YOUR_CLIENT_ID в коде на ваш реальный Client ID</li>
            </ol>
            <button onclick="closeSetupDialog()" class="close-dialog-btn">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    document.body.appendChild(setupDialog);
}

// Close setup dialog
function closeSetupDialog() {
    const dialog = document.querySelector('.setup-dialog');
    if (dialog) {
        dialog.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => dialog.remove(), 300);
    }
}

// Send to Google Sheets (optional integration)
async function sendToGoogleSheets(userData) {
    if (!window.GOOGLE_SHEETS_URL) {
        console.log('⚠️ Google Sheets URL не настроен');
        return;
    }
    
    try {
        const response = await fetch(window.GOOGLE_SHEETS_URL, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });
        
        if (response.ok) {
            console.log('✅ Данные отправлены в Google Sheets');
        } else {
            console.error('❌ Ошибка отправки в Google Sheets:', response.status);
        }
    } catch (error) {
        console.error('❌ Ошибка отправки в Google Sheets:', error);
    }
}

// Send welcome email (optional EmailJS integration)
async function sendWelcomeEmail(userEmail, userName) {
    if (!window.emailjs || !window.EMAILJS_CONFIG) {
        console.log('⚠️ EmailJS не настроен');
        return;
    }
    
    const templateParams = {
        to_email: userEmail,
        to_name: userName,
        drive_folder_url: GOOGLE_DRIVE_FOLDER_URL,
        website_url: window.location.origin
    };
    
    try {
        await emailjs.send(
            window.EMAILJS_CONFIG.serviceId,
            window.EMAILJS_CONFIG.templateId,
            templateParams
        );
        console.log('✅ Email отправлен:', userEmail);
    } catch (error) {
        console.error('❌ Ошибка отправки email:', error);
    }
}

// Load Google API
function loadGoogleAPI() {
    // Only load if CLIENT_ID is properly configured
    if (GOOGLE_CLIENT_ID !== 'YOUR_CLIENT_ID.apps.googleusercontent.com') {
        const script = document.createElement('script');
        script.src = 'https://apis.google.com/js/api.js';
        script.onload = initializeGoogleAuth;
        script.onerror = () => {
            console.error('❌ Не удалось загрузить Google APIs');
            showGoogleAPIError();
        };
        document.head.appendChild(script);
    } else {
        console.log('⚠️ Google Client ID не настроен. Использование demo режима.');
        updateAuthButton();
    }
}

// Initialize enhanced features after page load
window.addEventListener('load', () => {
    // Add loading complete animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Load Google API
    loadGoogleAPI();
    
    // Show cookie banner if needed
    showCookieBanner();
    
    console.log('🚀 Carnivore Mastery website loaded with Google Drive integration!');
    trackEvent('page_loaded', window.location.pathname);
});