document.addEventListener('DOMContentLoaded', function() {
    // Cart management
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Update cart count in header with pulse animation
    function updateCartCount() {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        const cartCountElement = document.getElementById('cart-count');
        cartCountElement.textContent = count;
        
        // Trigger pulse animation on cart icon
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.style.animation = 'pulse 0.5s ease';
            setTimeout(() => cartIcon.style.animation = '', 500); // Reset after animation
        }
    }

    // Add to cart with button click animation
    function addToCart(id, name, price) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id, name, price: parseFloat(price), quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${name} added to cart!`);
    }

    // Remove from cart
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }

    // Update quantity
    function updateQuantity(id, newQuantity) {
        const item = cart.find(item => item.id === id);
        if (item && newQuantity > 0) {
            item.quantity = newQuantity;
        } else if (newQuantity === 0) {
            removeFromCart(id);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
    }

    // Display cart items
    function displayCart() {
        const cartItems = document.getElementById('cart-items');
        const totalPrice = document.getElementById('total-price');
        if (!cartItems || !totalPrice) return;

        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;
            cartItems.innerHTML += `
                <div class="cart-item">
                    <h4>${item.name}</h4>
                    <p>Price: $${item.price.toFixed(2)}</p>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                    <p>Subtotal: $${subtotal.toFixed(2)}</p>
                    <button onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
        });
        totalPrice.textContent = total.toFixed(2);
        document.getElementById('checkout-btn').style.display = cart.length > 0 ? 'inline-block' : 'none';
    }

    // Display checkout summary
    function displayCheckout() {
        const checkoutItems = document.getElementById('checkout-items');
        const checkoutTotal = document.getElementById('checkout-total');
        if (!checkoutItems || !checkoutTotal) return;

        checkoutItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;
            checkoutItems.innerHTML += `<p>${item.name} x${item.quantity} - $${subtotal.toFixed(2)}</p>`;
        });
        checkoutTotal.textContent = total.toFixed(2);
    }

    // Checkout form submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            // Simulate order placement
            localStorage.setItem('order', JSON.stringify(cart));
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            window.location.href = 'order-confirmation.html';
        });
    }

    // Display order confirmation
    function displayOrderConfirmation() {
        const orderItems = document.getElementById('order-items');
        const orderTotal = document.getElementById('order-total');
        if (!orderItems || !orderTotal) return;

        const order = JSON.parse(localStorage.getItem('order')) || [];
        orderItems.innerHTML = '';
        let total = 0;
        order.forEach(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;
            orderItems.innerHTML += `<p>${item.name} x${item.quantity} - $${subtotal.toFixed(2)}</p>`;
        });
        orderTotal.textContent = total.toFixed(2);
    }

    // Event listeners for add to cart buttons with click animation
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            // Trigger button click animation
            this.style.animation = 'buttonClick 0.3s ease';
            setTimeout(() => this.style.animation = '', 300); // Reset after animation

            const card = this.closest('.menu-card');
            const id = card.dataset.id;
            const name = card.dataset.name;
            const price = card.dataset.price;
            addToCart(id, name, price);
        });
    });

    // Initialize on page load
    updateCartCount();
    if (document.getElementById('cart-items')) displayCart();
    if (document.getElementById('checkout-items')) displayCheckout();
    if (document.getElementById('order-items')) displayOrderConfirmation();

    // Hamburger menu toggle (existing)
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Form validations (existing)
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            const password = document.getElementById('password').value;
            if (password.length < 6) {
                alert('Password must be at least 6 characters long.');
                e.preventDefault();
            }
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            if (!username || !password) {
                alert('Please fill in all fields.');
                e.preventDefault();
            }
        });
    }

    // Fade-in animations on scroll (existing)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    document.querySelectorAll('.featured-menu, .menu-grid, .story, .store-locator, .form-section').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
});