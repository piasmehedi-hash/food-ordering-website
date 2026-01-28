// Food items data
const foodItems = [
    {
        id: 1,
        name: "Margherita Classic",
        category: "pizza",
        price: 1429,
        description: "Fresh mozzarella, basil, and tomato sauce on a crispy thin crust",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
        emoji: "🍕"
    },
    {
        id: 2,
        name: "Pepperoni Deluxe",
        category: "pizza",
        price: 1649,
        description: "Loaded with premium pepperoni and extra cheese",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
        emoji: "🍕"
    },
    {
        id: 3,
        name: "Veggie Supreme",
        category: "pizza",
        price: 1539,
        description: "Bell peppers, mushrooms, olives, onions, and fresh vegetables",
        image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&h=300&fit=crop",
        emoji: "🍕"
    },
    {
        id: 4,
        name: "Classic Cheeseburger",
        category: "burger",
        price: 1099,
        description: "Angus beef patty, cheddar cheese, lettuce, tomato, and special sauce",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        emoji: "🍔"
    },
    {
        id: 5,
        name: "BBQ Bacon Burger",
        category: "burger",
        price: 1319,
        description: "Smoky BBQ sauce, crispy bacon, onion rings, and cheddar",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop",
        emoji: "🍔"
    },
    {
        id: 6,
        name: "Mushroom Swiss",
        category: "burger",
        price: 1209,
        description: "Sautéed mushrooms, Swiss cheese, and truffle aioli",
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
        emoji: "🍔"
    },
    {
        id: 7,
        name: "Chicken Biryani",
        category: "biryani",
        price: 1539,
        description: "Fragrant basmati rice with tender chicken and aromatic spices",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop",
        emoji: "🍛"
    },
    {
        id: 8,
        name: "Mutton Biryani",
        category: "biryani",
        price: 1869,
        description: "Slow-cooked mutton with saffron-infused basmati rice",
        image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=400&h=300&fit=crop",
        emoji: "🍛"
    },
    {
        id: 9,
        name: "Vegetable Biryani",
        category: "biryani",
        price: 1319,
        description: "Mixed vegetables, paneer, and fragrant spices in basmati rice",
        image: "https://images.unsplash.com/photo-1633945274309-7ae8a4d10cd5?w=400&h=300&fit=crop",
        emoji: "🍛"
    },
    {
        id: 10,
        name: "Fresh Mango Smoothie",
        category: "drinks",
        price: 659,
        description: "Creamy mango blend with yogurt and honey",
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop",
        emoji: "🥤"
    },
    {
        id: 11,
        name: "Iced Coffee",
        category: "drinks",
        price: 549,
        description: "Cold brew coffee with cream and vanilla",
        image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=300&fit=crop",
        emoji: "🥤"
    },
    {
        id: 12,
        name: "Berry Blast",
        category: "drinks",
        price: 604,
        description: "Mixed berries with ice and a splash of lemon",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop",
        emoji: "🥤"
    },
    {
        id: 13,
        name: "Chocolate Lava Cake",
        category: "dessert",
        price: 879,
        description: "Warm chocolate cake with molten center and vanilla ice cream",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop",
        emoji: "🍰"
    },
    {
        id: 14,
        name: "New York Cheesecake",
        category: "dessert",
        price: 769,
        description: "Creamy cheesecake with strawberry compote",
        image: "https://images.unsplash.com/photo-1533134385364-f5d7c6877e33?w=400&h=300&fit=crop",
        emoji: "🍰"
    },
    {
        id: 15,
        name: "Tiramisu",
        category: "dessert",
        price: 934,
        description: "Italian classic with espresso-soaked ladyfingers and mascarpone",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
        emoji: "🍰"
    }
];

// Cart management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Add to cart
function addToCart(itemId) {
    const item = foodItems.find(f => f.id === itemId);
    if (!item) return;

    const existingItem = cart.find(c => c.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Visual feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Added!';
    btn.style.background = '#10B981';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 1000);
}

// Buy now - redirect to order details
function buyNow(itemId) {
    const item = foodItems.find(f => f.id === itemId);
    if (!item) return;

    // Clear cart and add this item
    cart = [{
        ...item,
        quantity: 1
    }];
    
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = 'order-details.html';
}

// Category filtering
function filterByCategory(category) {
    const sections = document.querySelectorAll('.food-section');
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    // Update active button
    categoryBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });
    
    // Show/hide sections
    sections.forEach(section => {
        if (category === 'all') {
            section.style.display = 'block';
        } else {
            section.style.display = section.dataset.category === category ? 'block' : 'none';
        }
    });
}

// Search functionality
function searchFood(query) {
    const sections = document.querySelectorAll('.food-section');
    const lowerQuery = query.toLowerCase().trim();
    
    if (!lowerQuery) {
        sections.forEach(section => section.style.display = 'block');
        return;
    }
    
    sections.forEach(section => {
        const cards = section.querySelectorAll('.food-card');
        let hasVisibleCard = false;
        
        cards.forEach(card => {
            const name = card.querySelector('.food-name').textContent.toLowerCase();
            const description = card.querySelector('.food-description').textContent.toLowerCase();
            
            if (name.includes(lowerQuery) || description.includes(lowerQuery)) {
                card.style.display = 'block';
                hasVisibleCard = true;
            } else {
                card.style.display = 'none';
            }
        });
        
        section.style.display = hasVisibleCard ? 'block' : 'none';
    });
}

// Initialize home page
function initHomePage() {
    // Category filtering
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterByCategory(btn.dataset.category);
        });
    });
    
    // Search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchFood(e.target.value);
        });
    }
    
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.food-card');
            const itemId = parseInt(card.dataset.id);
            addToCart(itemId);
        });
    });
    
    // Buy now buttons
    const buyNowBtns = document.querySelectorAll('.buy-now');
    buyNowBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.food-card');
            const itemId = parseInt(card.dataset.id);
            buyNow(itemId);
        });
    });
    
    updateCartCount();
}

// Order Details Page
function renderOrderItems() {
    const orderItemsContainer = document.getElementById('orderItems');
    const emptyOrder = document.getElementById('emptyOrder');
    
    if (cart.length === 0) {
        orderItemsContainer.style.display = 'none';
        emptyOrder.style.display = 'block';
        return;
    }
    
    orderItemsContainer.style.display = 'flex';
    emptyOrder.style.display = 'none';
    
    orderItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="order-item" style="animation-delay: ${index * 0.1}s">
            <div class="order-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="order-item-details">
                <h3 class="order-item-name">${item.name}</h3>
                <p class="order-item-price">৳${item.price.toLocaleString('en-BD')}</p>
            </div>
            <div class="order-item-controls">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
}

function updateQuantity(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeItem(itemId);
        return;
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    renderOrderItems();
    updatePricing();
    updateCartCount();
}

function removeItem(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderOrderItems();
    updatePricing();
    updateCartCount();
}

function updatePricing() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = cart.length > 0 ? 60 : 0;
    const taxRate = 0.05; // 5% tax
    const tax = Math.round(subtotal * taxRate);
    const total = subtotal + deliveryFee + tax;
    
    document.getElementById('subtotal').textContent = `৳${subtotal.toLocaleString('en-BD')}`;
    document.getElementById('deliveryFee').textContent = `৳${deliveryFee}`;
    document.getElementById('tax').textContent = `৳${tax.toLocaleString('en-BD')}`;
    document.getElementById('total').textContent = `৳${total.toLocaleString('en-BD')}`;
}

function initOrderPage() {
    renderOrderItems();
    updatePricing();
    updateCartCount();
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            alert('Order placed successfully! 🎉\n\nThank you for choosing Craving. Your delicious food will be delivered soon!');
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            window.location.href = 'index.html';
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.main-content')) {
        initHomePage();
    } else if (document.querySelector('.order-page')) {
        initOrderPage();
    }
});
