/**
 * Royal Bengal Thekua - Interactive JavaScript
 * Production-ready, vanilla JavaScript
 */


// DOM Content Loaded - Initialize Everything

document.addEventListener('DOMContentLoaded', function() {
    
    initMobileMenu();
    initScrollAnimations();
    initStickyNavbar();
    initBackToTop();
    initVideoModal();
    initProductInteractions();
    init3DProduct();
    initSmoothScroll();
    initLazyLoading();
    initCartSystem();
    initActiveNavLink();
    updateCartBadge();
    
    console.log('Royal Bengal Thekua - Website Loaded Successfully! 🎉');
});


// Mobile Menu Toggle

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!hamburger || !navMenu) return;
    
    // Toggle menu
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}


// Sticky Navbar on Scroll

function initStickyNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for background change
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
}


// Scroll Animations (Intersection Observer)

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}


// Back to Top Button

function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// Video Modal/Player

function initVideoModal() {
    const watchVideoBtn = document.getElementById('watchVideoBtn');
    if (!watchVideoBtn) return;
    
    watchVideoBtn.addEventListener('click', function() {
        // Scroll to video section
        const videoSection = document.getElementById('video');
        if (videoSection) {
            videoSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });
        }
    });
    
    // Premium scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator-premium');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const trustSection = document.querySelector('.trust-section');
            if (trustSection) {
                trustSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Pause video on scroll for better performance
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        let ticking = false;
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    const heroSection = document.getElementById('home');
                    if (heroSection) {
                        const rect = heroSection.getBoundingClientRect();
                        if (rect.bottom < 0) {
                            heroVideo.pause();
                        } else if (rect.top < window.innerHeight) {
                            heroVideo.play().catch(err => console.log('Video play prevented:', err));
                        }
                    }
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
}


// Product Card Interactions

function initProductInteractions() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Add ripple effect on click
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('buy-btn')) return;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = card.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            card.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}


// 3D Product Rotation

function init3DProduct() {
    const product3D = document.getElementById('product3D');
    if (!product3D) return;
    
    const product3DImage = product3D.querySelector('.product-3d-image');
    let isDragging = false;
    let startX = 0;
    let currentRotation = 0;
    
    // Mouse events
    product3D.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);
    
    // Touch events for mobile
    product3D.addEventListener('touchstart', function(e) {
        startDrag(e.touches[0]);
    });
    
    document.addEventListener('touchmove', function(e) {
        if (isDragging) {
            e.preventDefault();
            drag(e.touches[0]);
        }
    });
    
    document.addEventListener('touchend', endDrag);
    
    function startDrag(e) {
        isDragging = true;
        startX = e.clientX || e.pageX;
        product3D.style.cursor = 'grabbing';
    }
    
    function drag(e) {
        if (!isDragging) return;
        
        const currentX = e.clientX || e.pageX;
        const diff = currentX - startX;
        const rotationAmount = diff * 0.5; // Sensitivity
        
        currentRotation += rotationAmount;
        
        if (product3DImage) {
            product3DImage.style.transform = `rotate(${currentRotation}deg) scale(1.05)`;
        }
        
        startX = currentX;
    }
    
    function endDrag() {
        isDragging = false;
        product3D.style.cursor = 'grab';
    }
    
    // Auto-rotate on hover (desktop only)
    if (window.innerWidth > 768) {
        let rotationInterval;
        
        product3D.addEventListener('mouseenter', function() {
            if (!isDragging) {
                rotationInterval = setInterval(function() {
                    currentRotation += 1;
                    if (product3DImage) {
                        product3DImage.style.transform = `rotate(${currentRotation}deg) scale(1.05)`;
                    }
                }, 30);
            }
        });
        
        product3D.addEventListener('mouseleave', function() {
            clearInterval(rotationInterval);
            if (product3DImage) {
                product3DImage.style.transform = 'rotate(0deg) scale(1)';
            }
            currentRotation = 0;
        });
    }
}

// Smooth Scroll for Navigation Links

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (targetId === '#' || targetId === '#privacy' || targetId === '#terms' || targetId === '#refund') {
                e.preventDefault();
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Calculate offset for fixed navbar
                const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active Navigation Link Indicator

function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Lazy Loading Images

function initLazyLoading() {
    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Load image if it has data-src
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Add CSS Animations Dynamically

let cart = JSON.parse(localStorage.getItem('royalBengalCart')) || [];
    
    // Add to cart button handlers
    const buyButtons = document.querySelectorAll('.buy-btn');
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productName = this.dataset.product;
            const productPrice = this.dataset.price;
            
            if (!productName || !productPrice) return;
            
            // Add to cart
            addToCart(productName, productPrice, this);
        });
    });
    
    function addToCart(name, price, button) {
        const product = {
            name: name,
            price: parseInt(price),
            quantity: 1,
            id: Date.now()
        };
        
        cart.push(product);
        localStorage.setItem('royalBengalCart', JSON.stringify(cart));
        
        // Visual feedback
        showAddToCartAnimation(button);
        showCartNotification(name);
        updateCartBadge();
        
        console.log('Added to cart:', product);
    }
    
    function showAddToCartAnimation(button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> Added!';
        button.style.background = 'linear-gradient(135deg, #28A745, #218838)';
        button.style.color = '#fff';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
            button.style.color = '';
        }, 2000);
    }
    
    function showCartNotification(productName) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${productName} added to cart!</span>
        `;
        
        // Add styles dynamically
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(135deg, #28A745, #218838);
            color: white;
            padding: 15px 20px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            font-weight: 600;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // View cart - Open cart modal
    function viewCart() {
        const cartModal = document.getElementById('cartModal');
        const cartModalBody = document.getElementById('cartModalBody');
        const cartTotalAmount = document.getElementById('cartTotalAmount');
        
        if (!cartModal || !cartModalBody) return;
        
        // Show modal
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Render cart items
        if (cart.length === 0) {
            cartModalBody.innerHTML = `
                <div class="cart-empty">
                    <div class="cart-empty-icon">
                        <i class="fas fa-shopping-cart"></i>
                    </div>
                    <h3>Your cart is empty</h3>
                    <p>Start adding some delicious Royal Bengal Thekua!</p>
                    <a href="#products" class="cart-empty-btn" onclick="closeCartModal()">
                        <i class="fas fa-box"></i> Browse Products
                    </a>
                </div>
            `;
            if (cartTotalAmount) cartTotalAmount.textContent = '₹0';
        } else {
            cartModalBody.innerHTML = cart.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-header">
                        <div>
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">₹${item.price}</div>
                        </div>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove item">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                    <div class="cart-item-controls">
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="decreaseQuantity(${item.id})" aria-label="Decrease quantity">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="increaseQuantity(${item.id})" aria-label="Increase quantity">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <div class="cart-item-subtotal">
                            <span class="cart-item-subtotal-label">Subtotal:</span>
                            <span class="cart-item-subtotal-value">₹${item.price * item.quantity}</span>
                        </div>
                    </div>
                </div>
            `).join('');
            
            if (cartTotalAmount) {
                cartTotalAmount.textContent = `₹${calculateTotal()}`;
            }
        }
    }
    
    // Close cart modal
    window.closeCartModal = function() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
    
    // Setup cart modal event listeners
    const cartModalClose = document.getElementById('cartModalClose');
    const cartModalOverlay = document.getElementById('cartModalOverlay');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cartModalClose) {
        cartModalClose.addEventListener('click', closeCartModal);
    }
    
    if (cartModalOverlay) {
        cartModalOverlay.addEventListener('click', closeCartModal);
    }
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear your cart?')) {
                cart = [];
                localStorage.removeItem('royalBengalCart');
                updateCartBadge();
                viewCart(); // Refresh modal
                showCartNotification('Cart cleared successfully');
            }
        });
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            const phoneNumber = '918100196449';
            let orderMessage = 'Hi, I want to order from Royal Bengal Thekua:\\n\\n';
            
            cart.forEach((item, index) => {
                orderMessage += `${index + 1}. ${item.name}\\n`;
                orderMessage += `   Quantity: ${item.quantity}\\n`;
                orderMessage += `   Price: ₹${item.price} each\\n`;
                orderMessage += `   Subtotal: ₹${item.price * item.quantity}\\n\\n`;
            });
            
            orderMessage += `💰 Total Amount: ₹${calculateTotal()}\\n\\n`;
            orderMessage += 'Please confirm my order. Thank you!';
            
            const encodedMessage = encodeURIComponent(orderMessage);
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            
            window.open(whatsappURL, '_blank', 'noopener,noreferrer');
            closeCartModal();
        });
    }
    
    // Increase quantity
    window.increaseQuantity = function(itemId) {
        const item = cart.find(i => i.id === itemId);
        if (item) {
            item.quantity++;
            localStorage.setItem('royalBengalCart', JSON.stringify(cart));
            viewCart(); // Refresh modal
        }
    };
    
    // Decrease quantity
    window.decreaseQuantity = function(itemId) {
        const item = cart.find(i => i.id === itemId);
        if (item) {
            if (item.quantity > 1) {
                item.quantity--;
                localStorage.setItem('royalBengalCart', JSON.stringify(cart));
                viewCart(); // Refresh modal
            } else {
                removeFromCart(itemId);
            }
        }
    };
    
    // Remove from cart
    window.removeFromCart = function(itemId) {
        const itemIndex = cart.findIndex(i => i.id === itemId);
        if (itemIndex > -1) {
            const itemName = cart[itemIndex].name;
            cart.splice(itemIndex, 1);
            localStorage.setItem('royalBengalCart', JSON.stringify(cart));
            updateCartBadge();
            viewCart(); // Refresh modal
            showCartNotification(`${itemName} removed from cart`);
        }
    };
    
    function calculateTotal() {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    // Clear cart function (utility)
    window.clearCart = function() {
        if (confirm('Are you sure you want to clear your cart?')) {
            cart = [];
            localStorage.removeItem('royalBengalCart');
            updateCartBadge();
            console.log('Cart cleared');
            showCartNotification('Cart cleared successfully');
            
            // Refresh modal if open
            const cartModal = document.getElementById('cartModal');
            if (cartModal && cartModal.classList.contains('active')) {
                viewCart();
            }
        }
    };
    
    // Get cart function (utility)
    window.getCart = function() {
        return cart;
    };
    
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 215, 0, 0.4);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


// Performance Monitoring

window.addEventListener('load', function() {
    // Log performance metrics
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        
        console.log(`Page Load Time: ${pageLoadTime}ms`);
    }
});


// Error Handling

window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.message);
});


// Detect Slow Connection

if ('connection' in navigator) {
    const connection = navigator.connection;
    if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
        console.warn('Slow connection detected. Consider loading optimized assets.');
    }
}


// Keyboard Accessibility

document.addEventListener('keydown', function(e) {
    // Escape key to close mobile menu and cart modal
    if (e.key === 'Escape') {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        const cartModal = document.getElementById('cartModal');
        
        // Close cart modal if open
        if (cartModal?.classList.contains('active')) {
            closeCartModal();
        } 
        // Otherwise close mobile menu if open
        else if (hamburger?.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// Scroll Progress Indicator (Optional)

function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #FFD700, #DAA520);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Uncomment to enable scroll progress indicator
// initScrollProgress();


// WhatsApp Helper Functions

function openWhatsAppWithProduct(productName, price) {
    const phoneNumber = '918100196449';
    const message = `Hi, I want to order ${productName} (₹${price}) from Royal Bengal Thekua.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
}

// Make it globally accessible
window.openWhatsAppWithProduct = openWhatsAppWithProduct;

// Console Welcome Message
console.log(
    '%c🎉 Welcome to Royal Bengal Thekua! 🎉',
    'font-size: 20px; font-weight: bold; color: #FFD700; background: #8B4513; padding: 10px; border-radius: 5px;'
);
console.log(
    '%cAuthentic Traditional Bihar Thekua - Made with Love, Delivered with Care',
    'font-size: 14px; color: #8B4513; font-style: italic;'
);
console.log(
    '%cWebsite Status: ✅ All systems operational',
    'font-size: 12px; color: #28A745; font-weight: bold;'
);

// Export functions for external use (if needed)

window.RoyalBengalThekua = {
    openWhatsAppWithProduct,
    clearCart: window.clearCart,
    getCart: window.getCart,
    viewCart: window.viewCart
};
