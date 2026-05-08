/* Mita Pay Application Logic */

document.addEventListener('DOMContentLoaded', () => {
    console.log('Mita Pay App Initialized');
    
    // Initialize Navigation
    initNavigation();
    
    // Initialize UI Helpers
    initUIHelpers();
});

/**
 * Maps UI elements to their respective pages based on text or context.
 */
function initNavigation() {
    const navMap = {
        'Home': '../dashboard_mita_pay/code.html',
        'Dashboard': '../dashboard_mita_pay/code.html',
        'Login': '../login_mita_pay/code.html',
        'Sign In': '../dashboard_mita_pay/code.html', // Redirect to dashboard on login for demo
        'Sign Up': '../sign_up_mita_pay/code.html',
        'Create Account': '../dashboard_mita_pay/code.html',
        'Profile': '../profile_mita_pay/code.html',
        'History': '../history_mita_pay/code.html',
        'Cards': '../cards_gift_cards_mita_pay/code.html',
        'Add Money': '../add_money_mita_pay/code.html',
        'Withdraw': '../withdraw_mita_pay/code.html',
        'Notifications': '../notifications_mita_pay/code.html',
        'QR Code': '../qr_payments_mita_pay/code.html',
        'Remittance': '../remittance_mita_pay/code.html',
        'Bills': '../bills_topup_mita_pay/code.html',
        'Security': '../security_mita_pay/code.html',
        'Splash': '../splash_mita_pay/code.html'
    };

    // Handle <a> tags
    document.querySelectorAll('a').forEach(link => {
        const text = link.textContent.trim();
        if (navMap[text] && (link.getAttribute('href') === '#' || !link.getAttribute('href'))) {
            link.href = navMap[text];
        }
    });

    // Handle <button> tags
    document.querySelectorAll('button').forEach(btn => {
        const text = btn.textContent.trim();
        // Check for specific buttons like "Sign In" or "Create Account"
        if (navMap[text]) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                window.location.href = navMap[text];
            });
        }
        
        // Handle icon-only navigation buttons in the bottom nav or side nav
        const iconSpan = btn.querySelector('.material-symbols-outlined');
        if (iconSpan) {
            const iconName = iconSpan.textContent.trim();
            const iconMap = {
                'home': '../dashboard_mita_pay/code.html',
                'history': '../history_mita_pay/code.html',
                'credit_card': '../cards_gift_cards_mita_pay/code.html',
                'person': '../profile_mita_pay/code.html',
                'qr_code_scanner': '../qr_payments_mita_pay/code.html',
                'notifications': '../notifications_mita_pay/code.html'
            };
            if (iconMap[iconName]) {
                btn.addEventListener('click', () => {
                    window.location.href = iconMap[iconName];
                });
            }
        }
    });
}

/**
 * General UI Interactivity
 */
function initUIHelpers() {
    // Toggle Password Visibility
    document.querySelectorAll('button[aria-label="Toggle password visibility"], button:has(.material-symbols-outlined:contains("visibility"))').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            const icon = btn.querySelector('.material-symbols-outlined');
            if (input.type === 'password') {
                input.type = 'text';
                icon.textContent = 'visibility_off';
            } else {
                input.type = 'password';
                icon.textContent = 'visibility';
            }
        });
    });

    // Handle Form Submissions (Mock)
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            if (form.getAttribute('action') === '#') {
                e.preventDefault();
                console.log('Form submitted (mock)');
                // If it's login or signup, redirect to dashboard
                if (window.location.pathname.includes('login') || window.location.pathname.includes('sign_up')) {
                    window.location.href = '../dashboard_mita_pay/code.html';
                }
            }
        });
    });
}
