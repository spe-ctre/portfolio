// const hamburger = document.querySelector('.hamburger');
// const mobileMenu = document.querySelector('.mobile-menu');

// hamburger.addEventListener('click', () => {
//     hamburger.classList.toggle('active');
//     mobileMenu.classList.toggle('active');
// });

// // Add logo animation for touch devices
// const logoWrapper = document.querySelector('.logo-wrapper');
// const logoImg = document.querySelector('.logo-icon img');

// // For mobile touch support
// logoWrapper.addEventListener('touchstart', () => {
//     logoImg.style.transform = 'rotate(360deg) scale(1.2)';
// });

// logoWrapper.addEventListener('touchend', () => {
//     setTimeout(() => {
//         logoImg.style.transform = 'rotate(0deg) scale(1)';
//     }, 1200);
// });

// // Theme toggle functionality - FIXED to work on ALL screens
// const themeToggles = document.querySelectorAll('.theme-toggle'); // Get ALL theme toggle buttons

// // Check for saved theme preference or default to dark mode
// const currentTheme = localStorage.getItem('theme') || 'dark';

// if (currentTheme === 'light') {
//     document.body.classList.add('light-theme');
//     document.body.style.background = 'linear-gradient(135deg, #e2e8f0, #f1f5f9)';
//     document.body.style.color = '#1e293b';
    
//     themeToggles.forEach(toggle => {
//         const icon = toggle.querySelector('i');
//         icon.classList.remove('fa-moon');
//         icon.classList.add('fa-sun');
//     });
// }

// // Add click event to ALL theme toggle buttons
// themeToggles.forEach(toggle => {
//     toggle.addEventListener('click', () => {
//         document.body.classList.toggle('light-theme');
        
//         // Update ALL icons and theme
//         if (document.body.classList.contains('light-theme')) {
//             // Light mode
//             themeToggles.forEach(btn => {
//                 const icon = btn.querySelector('i');
//                 icon.classList.remove('fa-moon');
//                 icon.classList.add('fa-sun');
//             });
//             document.body.style.background = 'linear-gradient(135deg, #e2e8f0, #f1f5f9)';
//             document.body.style.color = '#1e293b';
//             localStorage.setItem('theme', 'light');
//         } else {
//             // Dark mode
//             themeToggles.forEach(btn => {
//                 const icon = btn.querySelector('i');
//                 icon.classList.remove('fa-sun');
//                 icon.classList.add('fa-moon');
//             });
//             document.body.style.background = 'linear-gradient(135deg, #0f172a, #1e293b)';
//             document.body.style.color = '#f8fafc';
//             localStorage.setItem('theme', 'dark');
//         }
//     });
// });

// // Close mobile menu when clicking on a link
// document.querySelectorAll('.mobile-nav-link').forEach(link => {
//     link.addEventListener('click', () => {
//         mobileMenu.classList.remove('active');
//         hamburger.classList.remove('active');
//     });
// });


const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Add logo animation for touch devices
const logoWrapper = document.querySelector('.logo-wrapper');
const logoImg = document.querySelector('.logo-icon img');

if (logoWrapper && logoImg) {
    // For mobile touch support
    logoWrapper.addEventListener('touchstart', () => {
        logoImg.style.transform = 'rotate(360deg) scale(1.2)';
    });

    logoWrapper.addEventListener('touchend', () => {
        setTimeout(() => {
            logoImg.style.transform = 'rotate(0deg) scale(1)';
        }, 1200);
    });
}

// Theme toggle functionality - FIXED to work on ALL screens
const themeToggles = document.querySelectorAll('.theme-toggle');

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';

if (currentTheme === 'light') {
    document.body.classList.add('light-mode'); // FIXED: was 'light-theme'
    document.body.style.background = 'linear-gradient(135deg, #e2e8f0, #f1f5f9)';
    document.body.style.color = '#1e293b';
    
    themeToggles.forEach(toggle => {
        const icon = toggle.querySelector('i');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    });
}

// Add click event to ALL theme toggle buttons
themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode'); // FIXED: was 'light-theme'
        
        // Update ALL icons and theme
        if (document.body.classList.contains('light-mode')) { // FIXED: was 'light-theme'
            // Light mode
            themeToggles.forEach(btn => {
                const icon = btn.querySelector('i');
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            });
            document.body.style.background = 'linear-gradient(135deg, #e2e8f0, #f1f5f9)';
            document.body.style.color = '#1e293b';
            localStorage.setItem('theme', 'light');
        } else {
            // Dark mode
            themeToggles.forEach(btn => {
                const icon = btn.querySelector('i');
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            });
            document.body.style.background = 'linear-gradient(135deg, #0f172a, #1e293b)';
            document.body.style.color = '#f8fafc';
            localStorage.setItem('theme', 'dark');
        }
    });
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});


// ============================================
// 📧 EMAILJS CONTACT FORM INTEGRATION
// ============================================

// Configure EmailJS credentials
const EMAILJS_CONFIG = {
    serviceID: 'service_s2q2l3w',
    templateID: 'template_w5de43d',
    publicKey: 'NcrmxdJeePKhL4sgO'
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

// Get the contact form
const contactForm = document.querySelector('.contact-form');

// Handle form submission
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form values
        const formInputs = contactForm.querySelectorAll('input');
        const textarea = contactForm.querySelector('textarea');
        const submitBtn = contactForm.querySelector('.btn-gradient');
        
        const name = formInputs[0].value.trim();
        const email = formInputs[1].value.trim();
        const message = textarea.value.trim();

        // Basic validation
        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Show loading state
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        try {
            // Prepare template parameters
            const templateParams = {
                from_name: name,
                from_email: email,
                message: message,
                to_name: 'Spectre'
            };

            // Send email using EmailJS
            const response = await emailjs.send(
                EMAILJS_CONFIG.serviceID,
                EMAILJS_CONFIG.templateID,
                templateParams
            );

            console.log('SUCCESS!', response.status, response.text);
            
            // Show success message
            showNotification('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();

        } catch (error) {
            console.error('FAILED...', error);
            showNotification('❌ Oops! Something went wrong. Please try again or email me directly.', 'error');
        } finally {
            // Remove loading state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Helper function to show notifications
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `contact-notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 12px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        notification.style.color = 'white';
    } else {
        notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
        notification.style.color = 'white';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @media (max-width: 768px) {
        .contact-notification {
            right: 10px;
            left: 10px;
            max-width: calc(100% - 20px);
        }
    }
`;
document.head.appendChild(style);