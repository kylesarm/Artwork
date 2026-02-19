/* ============================================
   SHOP.JS — Product Data, Cart, Payments
   ============================================ */

// ================================
// CONFIGURATION — Easy to update
// ================================

// PayPal Client ID (replace with your live/sandbox client ID)
const PAYPAL_CLIENT_ID = ''; // e.g., 'AaBbCcDdEeFf...'

// Cash App Details
const CASHAPP_TAG = '$Cashtag'; // Replace with actual Cash App $cashtag

// ================================
// PRODUCT DATA — Add/edit artwork here
// ================================
const products = [
    {
        id: 'art-001',
        title: 'The Guardian',
        description: 'A dynamic 3D sculpture concept featuring a warrior figure with dramatic Chiaroscuro lighting and bold shadow work.',
        price: 45.00,
        category: 'sculpture',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=80',
        badge: 'Featured'
    },
    {
        id: 'art-002',
        title: 'Celestial Dreams',
        description: 'An ethereal digital illustration exploring cosmic themes with vibrant color gradients and luminous effects.',
        price: 35.00,
        category: 'illustration',
        image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=500&q=80',
        badge: 'New'
    },
    {
        id: 'art-003',
        title: 'Chiaroscuro Study I',
        description: 'Classical light and shadow study rendered in modern digital media, showcasing traditional techniques.',
        price: 55.00,
        category: 'painting',
        image: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=500&q=80',
        badge: ''
    },
    {
        id: 'art-004',
        title: 'Narrative Figures',
        description: 'A series of character studies capturing emotional storytelling through pose and expression.',
        price: 40.00,
        category: 'drawing',
        image: 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=500&q=80',
        badge: ''
    },
    {
        id: 'art-005',
        title: 'Digital Landscape',
        description: 'A sweeping digital landscape blending 3D rendering with painterly techniques for atmospheric depth.',
        price: 50.00,
        category: 'digital',
        image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&q=80',
        badge: ''
    },
    {
        id: 'art-006',
        title: 'Form & Shadow',
        description: 'Exploring the human form through carefully crafted cast shadows and dramatic side lighting.',
        price: 60.00,
        category: 'sculpture',
        image: 'https://images.unsplash.com/photo-1561839561-b13bcfe95254?w=500&q=80',
        badge: ''
    },
    {
        id: 'art-007',
        title: 'Urban Mythology',
        description: 'A modern mythological illustration set in an urban environment with cinematic composition.',
        price: 38.00,
        category: 'illustration',
        image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=500&q=80',
        badge: ''
    },
    {
        id: 'art-008',
        title: 'Contemplation',
        description: 'A contemplative portrait study using warm tones and soft directional lighting to convey introspection.',
        price: 42.00,
        category: 'painting',
        image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&q=80',
        badge: 'Popular'
    },
    {
        id: 'art-009',
        title: 'Gesture Studies',
        description: 'A collection of dynamic gesture drawings capturing movement and energy in minimal strokes.',
        price: 25.00,
        category: 'drawing',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&q=80',
        badge: ''
    },
    {
        id: 'art-010',
        title: 'Luminous Depths',
        description: 'Deep-sea inspired digital artwork with bioluminescent elements and rich color palettes.',
        price: 48.00,
        category: 'digital',
        image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=500&q=80',
        badge: 'New'
    }
];

// ================================
// CART STATE
// ================================
let cart = JSON.parse(localStorage.getItem('clintRatliffCart') || '[]');

// ================================
// INITIALIZATION
// ================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartUI();
    setupFilterButtons();
    setupCartInteractions();
    setupCheckout();
});

// ================================
// RENDER PRODUCTS
// ================================
function renderProducts(filter) {
    const grid = document.getElementById('artworkGrid');
    if (!grid) return;

    const filtered = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(product => `
    <div class="card fade-in fade-in--visible" data-category="${product.category}">
      <div class="card__image">
        <img src="${product.image}" alt="${product.title}" loading="lazy">
        ${product.badge ? `<span class="card__badge">${product.badge}</span>` : ''}
      </div>
      <div class="card__body">
        <h3 class="card__title">${product.title}</h3>
        <p class="card__desc">${product.description}</p>
        <p class="card__price">$${product.price.toFixed(2)}</p>
        <button class="btn btn--primary btn--sm btn--full" onclick="addToCart('${product.id}')">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

// ================================
// FILTER BUTTONS
// ================================
function setupFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
            btn.classList.add('filter-btn--active');
            renderProducts(btn.dataset.filter);
        });
    });
}

// ================================
// CART FUNCTIONS
// ================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if already in cart (digital items — no duplicates)
    if (cart.find(item => item.id === productId)) {
        showToast('This artwork is already in your cart');
        return;
    }

    cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image
    });

    saveCart();
    updateCartUI();
    showToast(`"${product.title}" added to cart`);

    // Open cart panel briefly
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('clintRatliffCart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.price, 0);
}

function updateCartUI() {
    // Update cart count badge
    const countBadges = document.querySelectorAll('#cartCount');
    countBadges.forEach(badge => {
        badge.textContent = cart.length;
        if (cart.length > 0) {
            badge.classList.add('nav__cart-count--visible');
        } else {
            badge.classList.remove('nav__cart-count--visible');
        }
    });

    // Update cart items
    const cartItemsEl = document.getElementById('cartItems');
    if (cartItemsEl) {
        if (cart.length === 0) {
            cartItemsEl.innerHTML = '<p class="cart-panel__empty">Your cart is empty</p>';
        } else {
            cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item__image">
            <img src="${item.image}" alt="${item.title}">
          </div>
          <div class="cart-item__info">
            <p class="cart-item__title">${item.title}</p>
            <p class="cart-item__price">$${item.price.toFixed(2)}</p>
          </div>
          <button class="cart-item__remove" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
        </div>
      `).join('');
        }
    }

    // Update total
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) {
        totalEl.textContent = `$${getCartTotal().toFixed(2)}`;
    }

    // Update checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

// ================================
// CART PANEL INTERACTIONS
// ================================
function setupCartInteractions() {
    const cartBtn = document.getElementById('navCartBtn');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');

    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
}

function openCart() {
    const panel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartOverlay');
    if (panel) panel.classList.add('cart-panel--open');
    if (overlay) overlay.classList.add('cart-overlay--open');
}

function closeCart() {
    const panel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartOverlay');
    if (panel) panel.classList.remove('cart-panel--open');
    if (overlay) overlay.classList.remove('cart-overlay--open');
}

// ================================
// CHECKOUT
// ================================
function setupCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    const modalClose = document.getElementById('modalClose');
    const checkoutModal = document.getElementById('checkoutModal');

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            closeCart();
            openCheckoutModal();
        });
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeCheckoutModal);
    }

    if (checkoutModal) {
        checkoutModal.addEventListener('click', (e) => {
            if (e.target === checkoutModal) closeCheckoutModal();
        });
    }

    // Payment option toggle
    const paypalOption = document.getElementById('paypalOption');
    const cashappOption = document.getElementById('cashappOption');

    if (paypalOption) {
        paypalOption.addEventListener('click', () => {
            paypalOption.classList.add('payment-option--active');
            if (cashappOption) cashappOption.classList.remove('payment-option--active');
            document.getElementById('paypalContainer').style.display = 'block';
            document.getElementById('cashappContainer').style.display = 'none';
        });
    }

    if (cashappOption) {
        cashappOption.addEventListener('click', () => {
            cashappOption.classList.add('payment-option--active');
            if (paypalOption) paypalOption.classList.remove('payment-option--active');
            document.getElementById('paypalContainer').style.display = 'none';
            document.getElementById('cashappContainer').style.display = 'block';
        });
    }

    // Cash App submit
    const cashappSubmit = document.getElementById('cashappSubmit');
    if (cashappSubmit) {
        cashappSubmit.addEventListener('click', () => {
            const email = document.getElementById('cashappEmail').value.trim();
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            cashappSubmit.textContent = 'Processing...';
            cashappSubmit.disabled = true;

            setTimeout(() => {
                alert(`Thank you! Your payment confirmation will be processed. A download link will be sent to ${email} within 24 hours.`);
                cart = [];
                saveCart();
                updateCartUI();
                closeCheckoutModal();
                cashappSubmit.textContent = "I've Sent Payment";
                cashappSubmit.disabled = false;
            }, 1500);
        });
    }
}

function openCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (!modal) return;

    // Populate summary
    const summaryEl = document.getElementById('checkoutSummary');
    if (summaryEl) {
        summaryEl.innerHTML = cart.map(item => `
      <div style="display:flex; justify-content:space-between; padding: 0.5rem 0; font-size: 0.9375rem;">
        <span style="color: var(--text-secondary);">${item.title}</span>
        <span style="color: var(--text-primary); font-weight: 600;">$${item.price.toFixed(2)}</span>
      </div>
    `).join('');
    }

    const totalEl = document.getElementById('checkoutTotal');
    if (totalEl) {
        totalEl.textContent = `$${getCartTotal().toFixed(2)}`;
    }

    // Reset payment view
    const paypalOption = document.getElementById('paypalOption');
    const cashappOption = document.getElementById('cashappOption');
    if (paypalOption) paypalOption.classList.add('payment-option--active');
    if (cashappOption) cashappOption.classList.remove('payment-option--active');

    const paypalContainer = document.getElementById('paypalContainer');
    const cashappContainer = document.getElementById('cashappContainer');
    if (paypalContainer) paypalContainer.style.display = 'block';
    if (cashappContainer) cashappContainer.style.display = 'none';

    modal.classList.add('modal-overlay--open');

    // Load PayPal if configured
    if (PAYPAL_CLIENT_ID) {
        loadPayPalButtons();
    }
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    if (modal) modal.classList.remove('modal-overlay--open');
}

// ================================
// PAYPAL INTEGRATION
// ================================
function loadPayPalButtons() {
    // Load PayPal SDK if not already loaded
    if (window.paypal) {
        renderPayPalButtons();
        return;
    }

    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=USD`;
    script.onload = renderPayPalButtons;
    document.head.appendChild(script);
}

function renderPayPalButtons() {
    const container = document.getElementById('paypal-button-container');
    if (!container || !window.paypal) return;

    container.innerHTML = '';

    window.paypal.Buttons({
        createOrder: (data, actions) => {
            return actions.order.create({
                purchase_units: [{
                    amount: {
                        value: getCartTotal().toFixed(2)
                    },
                    description: `Clint Ratliff Art - ${cart.map(i => i.title).join(', ')}`
                }]
            });
        },
        onApprove: (data, actions) => {
            return actions.order.capture().then(details => {
                alert(`Payment completed! Thank you, ${details.payer.name.given_name}. Your download links will be available shortly.`);
                cart = [];
                saveCart();
                updateCartUI();
                closeCheckoutModal();
            });
        },
        onError: (err) => {
            console.error('PayPal error:', err);
            alert('Payment could not be processed. Please try again or use an alternative payment method.');
        },
        style: {
            color: 'gold',
            shape: 'rect',
            label: 'pay',
            height: 45
        }
    }).render('#paypal-button-container');
}

// ================================
// TOAST NOTIFICATION
// ================================
function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--bg-tertiary, #222);
    color: var(--text-primary, #edf0f2);
    border: 1px solid var(--border, rgba(255,255,255,0.08));
    padding: 0.875rem 1.5rem;
    border-radius: 8px;
    font-size: 0.875rem;
    font-weight: 500;
    z-index: 5000;
    opacity: 0;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
    font-family: 'IBM Plex Sans', sans-serif;
  `;

    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    // Auto-remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
