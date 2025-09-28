// Shopping Cart functionality
let cart = [];
let cartCount = 0;

// Product data
const products = {
    1: { name: "Pineapple Chia Delight", price: 12.99, weight: "500g", image: "Gemi2.4/images/ananas-ch-416x374.jpg" },
    2: { name: "Blueberry Boost", price: 11.49, weight: "450g", image: "Gemi2.4/images/b3-416x374.jpg" },
    3: { name: "Almond Crunch Supreme", price: 14.99, weight: "600g", image: "Gemi2.4/images/migdale.jpg" },
    4: { name: "Tropical Papaya Mix", price: 13.49, weight: "500g", image: "Gemi2.4/images/papaya.jpg" },
    5: { name: "Prune Power Bowl", price: 12.79, weight: "550g", image: "Gemi2.4/images/prune2-416x374.jpg" },
    6: { name: "Buttery Classic", price: 10.99, weight: "400g", image: "Gemi2.4/images/unt.jpg" },
    7: { name: "Signature Blend", price: 15.99, weight: "650g", image: "Gemi2.4/images/Untitled-1234-416x374.jpg" },
    8: { name: "Chocolate Chip Cookie", price: 13.99, weight: "500g", image: "Gemi2.4/bisc2-1024x922.jpg" }
};

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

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

    // Initialize cart count display
    updateCartDisplay();
});

// Add to Cart functionality
function addToCart(productId) {
    const product = products[productId];
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                weight: product.weight,
                image: product.image,
                quantity: 1
            });
        }
        
        cartCount++;
        updateCartDisplay();
        showAddToCartFeedback(product.name);
    }
}

// Update cart display
function updateCartDisplay() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Show add to cart feedback
function showAddToCartFeedback(productName) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `✓ ${productName} added to cart!`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #e74c3c, #ff6b9d);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 25px;
        font-weight: 700;
        z-index: 2000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Open cart modal
function openCartModal() {
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    // Clear existing items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #6c757d; font-weight: 600;">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
    } else {
        let total = 0;
        
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.style.cssText = `
                display: flex;
                align-items: center;
                gap: 1rem;
                padding: 1rem 0;
                border-bottom: 1px solid #f8f9fa;
            `;
            
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 10px;">
                <div style="flex: 1;">
                    <h4 style="margin: 0; color: #2c3e50;">${item.name}</h4>
                    <p style="margin: 0; color: #6c757d; font-weight: 600;">${item.weight}</p>
                </div>
                <div style="text-align: right;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <button onclick="updateCartQuantity(${item.id}, -1)" style="background: #ff6b9d; color: white; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer;">-</button>
                        <span style="font-weight: 700; min-width: 20px; text-align: center;">${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, 1)" style="background: #ff6b9d; color: white; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer;">+</button>
                    </div>
                    <div style="font-weight: 700; color: #e74c3c;">$${itemTotal.toFixed(2)}</div>
                </div>
            `;
            
            cartItems.appendChild(itemElement);
        });
        
        cartTotal.textContent = total.toFixed(2);
    }
    
    modal.style.display = 'block';
}

// Close cart modal
function closeCartModal() {
    const modal = document.getElementById('cartModal');
    modal.style.display = 'none';
}

// Update cart quantity
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        cartCount += change;
        
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
        
        updateCartDisplay();
        openCartModal(); // Refresh the modal display
    }
}

// Cart button event listener
document.addEventListener('DOMContentLoaded', function() {
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', openCartModal);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('cartModal');
        if (event.target === modal) {
            closeCartModal();
        }
    });
});

// FAQ Toggle functionality
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Toggle current item
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Newsletter subscription
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Show success message
    const notification = document.createElement('div');
    notification.className = 'newsletter-notification';
    notification.innerHTML = `✓ Thank you for subscribing with ${email}!`;
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #28a745, #20c997);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 25px;
        font-weight: 700;
        z-index: 2000;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        animation: fadeIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Clear the form
    event.target.reset();
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Product modal functionality (placeholder)
function openProductModal(productId) {
    const product = products[productId];
    if (product) {
        alert(`Quick View: ${product.name}\nPrice: $${product.price}\nWeight: ${product.weight}\n\nFull product details coming soon!`);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
    
    /* Mobile menu styles */
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: linear-gradient(135deg, #e74c3c, #ff6b9d);
            padding: 1rem;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        
        .nav-menu.active a {
            padding: 0.8rem 0;
            border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        
        .nav-menu.active .nav-buttons {
            flex-direction: column;
            gap: 1rem;
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid rgba(255,255,255,0.1);
        }
    }
`;
document.head.appendChild(style);

// Scroll animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.product-card, .faq-item, .instagram-post');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', handleScrollAnimations);
