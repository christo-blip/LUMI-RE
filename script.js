// Product Data Array
let products = [
    { id: 1, name: "Wireless Headphones", price: 120, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60" },
    { id: 2, name: "Smart Watch", price: 199, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=60" },
    { id: 3, name: "Cotton T-Shirt", price: 25, category: "Clothing", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop&q=60" },
    { id: 4, name: "Denim Jeans", price: 60, category: "Clothing", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&auto=format&fit=crop&q=60" },
    { id: 5, name: "Running Shoes", price: 150, category: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=60" },
    { id: 6, name: "Leather Boots", price: 200, category: "Footwear", image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=400&auto=format&fit=crop&q=60" },
    { id: 7, name: "Minimalist Desk", price: 250, category: "Furniture", image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&auto=format&fit=crop&q=60" },
    { id: 8, name: "Ergonomic Chair", price: 180, category: "Furniture", image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400&auto=format&fit=crop&q=60" },
    { id: 9, name: "Stainless Steel Blender", price: 89, category: "Kitchen", image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&auto=format&fit=crop&q=60" },
    // { id: 10, name: "Premium Knife Set", price: 145, category: "Kitchen", image: "https://images.unsplash.com/photo-1593618998160-e34014d67546?w=400&auto=format&fit=crop&q=60" },
    // { id: 11, name: "Non-stick Frying Pan", price: 55, category: "Kitchen", image: "https://images.unsplash.com/photo-1584990347449-a6e812d621b4?w=400&auto=format&fit=crop&q=60" },
    // { id: 12, name: "Digital Coffee Maker", price: 79, category: "Kitchen", image: "https://images.unsplash.com/photo-1520188613437-db7f339f4a13?w=400&auto=format&fit=crop&q=60" },
    { id: 13, name: "Bamboo Cutting Board", price: 35, category: "Kitchen", image: "https://images.unsplash.com/photo-1606913084603-3e7702b01627?w=400&auto=format&fit=crop&q=60" },
    { id: 14, name: "Smart Kitchen Scale", price: 65, category: "Kitchen", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&auto=format&fit=crop&q=60" }
];

// State
let cart = {}; 
let currentSubtotal = 0;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const accordionContainer = document.getElementById('accordionContainer');
const subtotalEl = document.getElementById('subtotalAmount');
const discountEl = document.getElementById('discountAmount');
const taxEl = document.getElementById('taxAmount');
const totalEl = document.getElementById('totalAmount');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');
const cartBadge = document.getElementById('cartBadge');
const taxValueInput = document.getElementById('taxValueInput');
const taxTypeSelect = document.getElementById('taxTypeSelect');

// Tab Navigation Logic
function showSection(sectionId, event) {
    if (event) event.preventDefault();
    
    // Hide all sections
    const sections = document.querySelectorAll('.tab-section');
    sections.forEach(sec => sec.style.display = 'none');
    
    // Show target section
    const target = document.getElementById(sectionId);
    if (target) {
        target.style.display = 'block';
    }
    
    // Update active state on nav links
    if (event && event.currentTarget) {
        const navLinks = document.querySelectorAll('.nav-btn');
        navLinks.forEach(link => link.classList.remove('active'));
        event.currentTarget.classList.add('active');
    }
}

// Init application
function init() {
    renderProducts();
    updateCartUI();
}

// Render product list with quantity inputs
function renderProducts() {
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <span class="product-name" id="display-name-${product.id}">${product.name}</span>
                <span class="product-price" id="display-price-${product.id}">₹${Number(product.price).toFixed(2)}</span>
                <div class="add-to-cart-container">
                    <input type="number" id="qty-${product.id}" class="product-qty-input" value="${cart[product.id] || 1}" min="1">
                    <button class="add-btn" onclick="addToCart(${product.id})">Add to selection</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Show Toast message
function showToast(msg = "Added to your selection") {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

// Add item to cart with dynamic quantity
function addToCart(productId) {
    const qtyInput = document.getElementById(`qty-${productId}`);
    let qty = 1;
    
    if (qtyInput) {
        qty = parseInt(qtyInput.value) || 1;
        if (qty < 1) qty = 1; 
    }

    if (cart[productId]) {
        cart[productId] += qty;
    } else {
        cart[productId] = qty;
    }
    showToast();
    updateCartUI();
}

// Field-level inline editing features
function makeEditable(fieldType, productId) {
    const input = document.getElementById(`cart-${fieldType}-${productId}`);
    if(!input) return;
    input.removeAttribute('readonly');
    input.focus();
    
    // Hide the edit button, show the save button
    document.getElementById(`edit-${fieldType}-${productId}`).style.display = 'none';
    document.getElementById(`save-${fieldType}-${productId}`).style.display = 'flex';
}

function saveField(fieldType, productId) {
    const input = document.getElementById(`cart-${fieldType}-${productId}`);
    if(!input) return;
    
    let val = input.value;
    
    // Update backing state
    if (fieldType === 'name') {
        const productIndex = products.findIndex(p => p.id === productId);
        if (productIndex !== -1) products[productIndex].name = val;
    } else if (fieldType === 'qty') {
        let q = parseInt(val) || 1;
        if (q <= 0) {
            delete cart[productId];
        } else {
            cart[productId] = q;
        }
    } else if (fieldType === 'rate') {
        let r = parseFloat(val) || 0;
        const productIndex = products.findIndex(p => p.id === productId);
        if (productIndex !== -1) products[productIndex].price = r;
    }

    // Re-lock the field and re-render
    input.setAttribute('readonly', 'true');
    renderProducts();
    updateCartUI();
    showToast(`Updated ${fieldType}`);
}

// Update UI
function updateCartUI() {
    accordionContainer.innerHTML = '';
    currentSubtotal = 0; // Reset before calculating
    
    // Sync cart quantity to product input box on main page
    Object.keys(cart).forEach(id => {
        const appQtyInput = document.getElementById(`qty-${id}`);
        if(appQtyInput) {
            appQtyInput.value = cart[id];
        }
    });

    // Calculate total items for badge
    let totalItems = 0;
    Object.values(cart).forEach(qty => totalItems += qty);
    
    if (totalItems > 0) {
        cartBadge.style.display = 'inline-block';
        cartBadge.textContent = totalItems;
    } else {
        cartBadge.style.display = 'none';
    }
    
    // Empty state
    if (Object.keys(cart).length === 0) {
        accordionContainer.innerHTML = `<div class="empty-state">No products selected yet.</div>`;
        updateBilling();
        return;
    }

    // Group items
    const groupedItems = {};
    Object.keys(cart).forEach(id => {
        const product = products.find(p => p.id == parseInt(id));
        if(!product) return;
        const cat = product.category;
        if (!groupedItems[cat]) groupedItems[cat] = [];
        groupedItems[cat].push({ product, qty: cart[id] });
    });

    // Render groups
    Object.keys(groupedItems).forEach(category => {
        const items = groupedItems[category];
        const totalItemsInCategory = items.reduce((sum, item) => sum + item.qty, 0);
        
        const groupEl = document.createElement('div');
        groupEl.className = 'accordion-group active'; // Default expanded
        
        const header = document.createElement('div');
        header.className = 'accordion-header';
        header.innerHTML = `
            <div class="category-title">
                ${category} <span class="category-count">${totalItemsInCategory}</span>
            </div>
            <svg class="accordion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke="currentColor">
                <path d="M6 9l6 6 6-6"/>
            </svg>
        `;
        
        header.onclick = () => groupEl.classList.toggle('active');
        groupEl.appendChild(header);

        const content = document.createElement('div');
        content.className = 'accordion-content';

        items.forEach(item => {
            const itemTotal = item.product.price * item.qty;
            currentSubtotal += itemTotal;
            
            const itemEl = document.createElement('div');
            itemEl.className = 'selected-item';
            
            itemEl.innerHTML = `
                <div class="item-inputs-grid">
                    <div class="input-group">
                        <span class="input-label">Product Name</span>
                        <div class="inline-edit-wrapper">
                            <input type="text" id="cart-name-${item.product.id}" class="cart-input" value="${item.product.name}" readonly>
                            <button id="edit-name-${item.product.id}" class="field-action field-edit-btn" onclick="makeEditable('name', ${item.product.id})">✎</button>
                            <button id="save-name-${item.product.id}" class="field-action field-save-btn" style="display:none;" onclick="saveField('name', ${item.product.id})">✔</button>
                        </div>
                    </div>
                    <div class="input-group">
                        <span class="input-label">Quantity</span>
                        <div class="inline-edit-wrapper">
                            <input type="number" id="cart-qty-${item.product.id}" class="cart-input" value="${item.qty}" min="0" readonly>
                            <button id="edit-qty-${item.product.id}" class="field-action field-edit-btn" onclick="makeEditable('qty', ${item.product.id})">✎</button>
                            <button id="save-qty-${item.product.id}" class="field-action field-save-btn" style="display:none;" onclick="saveField('qty', ${item.product.id})">✔</button>
                        </div>
                    </div>
                    <div class="input-group">
                        <span class="input-label">Rate (₹)</span>
                        <div class="inline-edit-wrapper">
                            <input type="number" id="cart-rate-${item.product.id}" class="cart-input" value="${Number(item.product.price).toFixed(2)}" step="0.01" readonly>
                            <button id="edit-rate-${item.product.id}" class="field-action field-edit-btn" onclick="makeEditable('rate', ${item.product.id})">✎</button>
                            <button id="save-rate-${item.product.id}" class="field-action field-save-btn" style="display:none;" onclick="saveField('rate', ${item.product.id})">✔</button>
                        </div>
                    </div>
                    <div class="input-group">
                        <span class="input-label">Amount (₹)</span>
                        <div class="inline-edit-wrapper">
                            <input type="text" class="cart-input amount-calc" value="${itemTotal.toFixed(2)}" readonly>
                        </div>
                    </div>
                </div>
                
                <div class="item-actions">
                    <button class="action-btn remove-btn" onclick="let q=document.getElementById('cart-qty-${item.product.id}'); q.value=0; saveField('qty', ${item.product.id});">Remove</button>
                </div>
            `;
            content.appendChild(itemEl);
        });

        groupEl.appendChild(content);
        accordionContainer.appendChild(groupEl);
    });

    updateBilling();
}

// Update Summary with dynamic tax and discount controls
function updateBilling() {
    const taxValue = parseFloat(document.getElementById('taxValueInput')?.value) || 0;
    const taxType = document.getElementById('taxTypeSelect')?.value || 'percent';

    const discountValue = parseFloat(document.getElementById('discountValueInput')?.value) || 0;
    const discountType = document.getElementById('discountTypeSelect')?.value || 'percent';

    // 1. Base Subtotal
    if(subtotalEl) {
        subtotalEl.textContent = `₹${currentSubtotal.toFixed(2)}`;
    }

    // 2. Calculate Discount
    let discount = 0;
    if (discountType === 'percent') {
        discount = currentSubtotal * (discountValue / 100);
    } else {
        discount = discountValue;
    }
 
    // Safety: don't let discount exceed subtotal
    if (discount > currentSubtotal) discount = currentSubtotal;

    if (discountEl) {
        discountEl.textContent = `- ₹${discount.toFixed(2)}`;
    }

    // 3. Taxable Amount (Subtotal minus Discount)
    let taxableAmount = currentSubtotal - discount;

    // 4. Calculate Tax
    let tax = 0;
    if (taxType === 'percent') {
        tax = taxableAmount * (taxValue / 100);
    } else {
        tax = taxValue; // Flat tax amount
    }
    
    if (taxEl) {
        taxEl.textContent = `₹${tax.toFixed(2)}`;
    }

    // 5. Total
    const total = taxableAmount + tax;

    if (totalEl) {
        totalEl.textContent = `₹${total.toFixed(2)}`;
    }
    
    // 6. Action Button State
    if (currentSubtotal > 0 && checkoutBtn) {
        checkoutBtn.removeAttribute('disabled');
        checkoutBtn.textContent = `Checkout (₹${total.toFixed(2)})`;
    } else if (checkoutBtn) {
        checkoutBtn.setAttribute('disabled', 'true');
        checkoutBtn.textContent = 'Complete Purchase';
    }
}

// Initialize
init();
