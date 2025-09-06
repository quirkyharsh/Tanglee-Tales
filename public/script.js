document.addEventListener('DOMContentLoaded', function() {
    // Get navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const heroSection = document.querySelector('.hero');
    const shopPage = document.querySelector('.shop-page');
    const aboutPage = document.querySelector('.about-page');
    const contactPage = document.querySelector('.contact-page');
    
    // Cart functionality
    let cartItems = [];
    let cartCount = 0;
    
    // Navigation handling
    function showSection(targetId) {
        // Hide all sections
        sections.forEach(section => {
            section.style.display = 'none';
        });
        
        // Remove active class from all nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Show target section and activate nav link
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
            
            // Add active class to corresponding nav link
            const activeLink = document.querySelector(`[href="#${targetId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }
    
    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
        });
    });
    
    // Hero button functionality
    const shopCollectionBtn = document.querySelector('.hero-buttons .btn-primary');
    const ourStoryBtn = document.querySelector('.hero-buttons .btn-secondary');
    
    if (shopCollectionBtn) {
        shopCollectionBtn.addEventListener('click', function() {
            showSection('shop');
        });
    }
    
    if (ourStoryBtn) {
        ourStoryBtn.addEventListener('click', function() {
            showSection('about');
        });
    }
    
    // View All Products button
    const viewAllBtn = document.querySelector('.view-all-container .btn-secondary');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function() {
            showSection('shop');
        });
    }
    
    // Category cards navigation
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            showSection('shop');
        });
    });
    
    // Custom order button
    const customOrderBtn = document.querySelector('.custom-orders .btn-primary');
    if (customOrderBtn) {
        customOrderBtn.addEventListener('click', function() {
            showSection('contact');
        });
    }
    
    // Back to Home buttons
    const backToHomeButtons = document.querySelectorAll('.about-page .btn-primary, .contact-page .btn-primary');
    backToHomeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            showSection('home');
        });
    });
    
    // Add to cart functionality
    function addToCart(productName, price) {
        cartItems.push({
            name: productName,
            price: price,
            id: Date.now()
        });
        cartCount++;
        updateCartDisplay();
        showCartNotification(productName);
    }
    
    function updateCartDisplay() {
        const cartIcon = document.querySelector('.cart-icon');
        if (cartCount > 0) {
            cartIcon.innerHTML = `🛒 (${cartCount})`;
        } else {
            cartIcon.innerHTML = '🛒';
        }
    }
    
    function showCartNotification(productName) {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.innerHTML = `✅ ${productName} added to cart!`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #D97B52;
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            z-index: 1001;
            animation: slideIn 0.3s ease;
        `;
        
        // Add slide in animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Add to cart button handlers
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            const priceText = productCard.querySelector('.current-price').textContent;
            const price = parseFloat(priceText.replace('$', ''));
            
            addToCart(productName, price);
        });
    });
    
    // Cart icon click handler
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.addEventListener('click', function() {
        if (cartItems.length === 0) {
            alert('Your cart is empty! Add some beautiful crochet items to get started.');
        } else {
            let cartSummary = 'Your Cart:\\n\\n';
            let total = 0;
            
            cartItems.forEach(item => {
                cartSummary += `${item.name} - $${item.price}\\n`;
                total += item.price;
            });
            
            cartSummary += `\\nTotal: $${total.toFixed(2)}`;
            alert(cartSummary);
        }
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const productCards = document.querySelectorAll('.shop-products-grid .product-card');
            
            productCards.forEach(card => {
                const productName = card.querySelector('.product-name').textContent.toLowerCase();
                const category = card.querySelector('.product-category').textContent.toLowerCase();
                
                if (productName.includes(searchTerm) || category.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Filter functionality
    const categoryFilter = document.querySelector('.filter-select');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            const selectedCategory = this.value.toLowerCase();
            const productCards = document.querySelectorAll('.shop-products-grid .product-card');
            
            productCards.forEach(card => {
                const category = card.querySelector('.product-category').textContent.toLowerCase();
                
                if (selectedCategory === 'all products' || category.includes(selectedCategory)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Clear filters button
    const clearFiltersBtn = document.querySelector('.clear-filters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            // Reset search input
            if (searchInput) {
                searchInput.value = '';
            }
            
            // Reset category filter
            if (categoryFilter) {
                categoryFilter.value = 'All Products';
            }
            
            // Show all products
            const productCards = document.querySelectorAll('.shop-products-grid .product-card');
            productCards.forEach(card => {
                card.style.display = 'block';
            });
        });
    }
    
    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const newsletterInput = newsletterForm.querySelector('input[type="email"]');
        const subscribeBtn = newsletterForm.querySelector('.btn-primary');
        
        subscribeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = newsletterInput.value.trim();
            
            if (email && email.includes('@')) {
                alert(`Thank you for subscribing! We'll send you updates about our latest crochet creations to ${email}.`);
                newsletterInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
    
    // Wishlist functionality
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    wishlistButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const isLiked = this.style.color === 'red';
            this.style.color = isLiked ? '#666' : 'red';
            
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            
            if (!isLiked) {
                showWishlistNotification(productName);
            }
        });
    });
    
    function showWishlistNotification(productName) {
        const notification = document.createElement('div');
        notification.innerHTML = `❤️ ${productName} added to wishlist!`;
        notification.style.cssText = `
            position: fixed;
            top: 150px;
            right: 20px;
            background: #B19CD9;
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            z-index: 1001;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Smooth scrolling for anchor links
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
    
    // Initialize: Show home section by default
    showSection('home');
    
    // Product hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Social media links (placeholder functionality)
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            alert('Thanks for your interest! Our social media pages are coming soon.');
        });
    });
    
    console.log('CozyStitch website loaded successfully!');
});