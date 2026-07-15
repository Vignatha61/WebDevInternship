const products = [
    {
        id: 1,
        name: "Wireless Noise Cancelling Headphones",
        price: 14999,
        category: "electronics",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/headphone/f/n/j/-original-imahdyu7sxsjzwpk.jpeg?q=90"
    },
    {
        id: 2,
        name: "Smart Fitness Tracker",
        price: 2999,
        category: "electronics",
        image: "https://rukminim1.flixcart.com/image/1536/1536/kyoqmq80/smart-band-tag/i/3/z/led-no-free-2-yes-yes-smartwatch-078-watch-series-7-bluetooth-original-imagavd347rfgjwy.jpeg?q=90"
    },
    {
        id: 3,
        name: "Gaming Mechanical Keyboard",
        price: 4599,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
    },
    {
        id: 4,
        name: "4K Ultra HD Monitor",
        price: 25999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf"
    },
    {
        id: 5,
        name: "Wireless Bluetooth Speaker",
        price: 3499,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
    },
    {
        id: 6,
        name: "Professional DSLR Camera",
        price: 54999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
    },
    {
        id: 7,
        name: "Portable Power Bank",
        price: 1999,
        category: "electronics",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/power-bank/m/h/5/10000-m-ah-li-polymer-ultra-compact-power-bank-18w-fast-charge-original-imahk6bkyhpagdkz.jpeg?q=90"
    },
    {
        id: 8,
        name: "Smart LED TV",
        price: 38999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1593784991095-a205069470b6"
    },
    {
        id: 9,
        name: "Wireless Earbuds",
        price: 4999,
        category: "electronics",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/headphone/r/c/j/-original-imahae3ea2j4mhkt.jpeg?q=90"
    },
    {
        id: 10,
        name: "Laptop Cooling Pad",
        price: 1499,
        category: "electronics",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/cooling-pad/y/d/5/cooling-pad-two-usb-port-lapcare-original-imahmtxxspcffc4z.jpeg?q=90"
    },
    {
        id: 11,
        name: "Gaming Mouse RGB",
        price: 1799,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db"
    },
    {
        id: 12,
        name: "USB-C Fast Charger",
        price: 999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0"
    },
    {
        id: 13,
        name: "Android Tablet",
        price: 12999,
        category: "electronics",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/tablet/w/n/b/-original-imahm8kmrquwetfh.jpeg?q=90"
    },
    {
        id: 14,
        name: "Portable Projector",
        price: 18999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e"
    },
    {
        id: 15,
        name: "Wireless Router",
        price: 3499,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1647427060118-4911c9821b82"
    },
    {
        id: 16,
        name: "Action Camera",
        price: 7999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39"
    },
    {
        id: 17,
        name: "Smartphone Gimbal",
        price: 5999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1516724562728-afc824a36e84"
    },
    {
        id: 18,
        name: "VR Headset",
        price: 14999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac"
    },
    {
        id: 19,
        name: "Mini Drone Camera",
        price: 10999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f"
    },
    {
        id: 20,
        name: "Smart Home Assistant",
        price: 4499,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1543512214-318c7553f230"
    },

    // ================= APPAREL =================

    {
        id: 21,
        name: "Oversized Cotton Hoodie",
        price: 2499,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/sweatshirt/k/b/n/xl-sweatshirt-clientale-original-imah7fvbwpfakfjq.jpeg?q=90"
    },
    {
        id: 22,
        name: "Running Sports Shoes",
        price: 6200,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/shoe/n/j/i/7-704031-7-cult-teal-original-imahg9gbtpe9wqch.jpeg?q=90"
    },
    {
        id: 23,
        name: "Casual Denim Jacket",
        price: 3499,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/jacket/6/a/8/m-1-no-920-denim-bj-55-white-leapard-original-imahj3fnag8z8dhw.jpeg?q=90"
    },
    {
        id: 24,
        name: "Slim Fit Jeans",
        price: 2299,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/jean/z/x/m/32-blue-denim05-brexx-original-imahyzynrbg5tkgs.jpeg?q=90"
    },
    {
        id: 25,
        name: "Classic White Sneakers",
        price: 3999,
        category: "apparel",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        id: 26,
        name: "Premium Leather Jacket",
        price: 7999,
        category: "apparel",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5"
    },
    {
        id: 27,
        name: "Cotton Round Neck T-Shirt",
        price: 799,
        category: "apparel",
        image: "https://images.unsplash.com/photo-1527719327859-c6ce80353573"
    },
    {
        id: 28,
        name: "Formal Office Shirt",
        price: 1499,
        category: "apparel",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157"
    },
    {
        id: 29,
        name: "Winter Sweatshirt",
        price: 1999,
        category: "apparel",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27"
    },
    {
        id: 30,
        name: "Cargo Jogger Pants",
        price: 1799,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/cargo/e/k/d/xl-caws-erenchino-original-imah46khhxgaczma.jpeg?q=90"
    },
    {
        id: 31,
        name: "Men's Polo T-Shirt",
        price: 1299,
        category: "apparel",
        image: "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450"
    },
    {
        id: 32,
        name: "Leather Shoes",
        price: 1599,
        category: "apparel",
        image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4"
    },
    {
        id: 33,
        name: "Traditional Ethnic Wear",
        price: 3999,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/lehenga-choli/a/i/o/free-half-sleeve-rk4062-pihu-yellow-semistitched-fabcartz-original-imah84yvenhy8umy.jpeg?q=90"
    },
    {
        id: 34,
        name: "Stylish Blazer",
        price: 4999,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/blazer/b/n/4/l-ee-qj1-seelai-34-darbar-in-original-imahf8jxe7zymgtt.jpeg?q=90"
    },
    {
        id: 35,
        name: "Beautiful Lehenga",
        price: 999,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/shopsy-lehenga-choli/m/x/u/free-full-sleeve-semi-stitched-44-lehenga-saree-wedding-party-original-imahdbkegy7hm99z.jpeg?q=90"
    },
    {
        id: 36,
        name: "Baby Girl Skirt Blazer",
        price: 2199,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/kids-apparel-combo/f/r/e/3-4-years-jaket-6-mth-mhabiba-original-imahh6mgs6wfd4gs.jpeg?q=90"
    },
    {
        id: 37,
        name: "Fashion Hoodie",
        price: 2799,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/shopsy-sweatshirt/h/w/2/xl-sh-gf-mswt-purple-1pcs-gyrfalcon-men-original-imah7fjtr4zbe9wx.jpeg?q=90"
    },
    {
        id: 38,
        name: "Elegant Saree",
        price: 4599,
        category: "apparel",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/sari/p/o/x/free-kanjivaram-sarees-kanjivaram-saree-banarasi-silk-high-original-imahhygy7rfkc4sb.jpeg?q=90"
    },
    {
        id: 39,
        name: "Designer Handbag",
        price: 3599,
        category: "apparel",
        image: "https://images.meesho.com/images/products/891042006/shutu_512.avif?width=512"
    },
    {
        id: 40,
        name: "Sports Training Shoes",
        price: 5499,
        category: "apparel",
        image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f"
    },

    // ================= ACCESSORIES =================

    {
        id: 41,
        name: "Minimalist Smart Watch",
        price: 8499,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/smartwatch/q/t/b/35-306-wrb-sw-twistgo-std-gld-pnk-android-ios-noise-yes-original-imah889pdgvzc2my.jpeg?q=90"
    },
    {
        id: 42,
        name: "Bluetooth Selfie Stick",
        price: 4999,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/selfie-stick/1/n/7/600-r1-selfie-stick-tripod-350-nafa-original-imah3sgmg6pxw3hm.jpeg?q=90"
    },
    {
        id: 43,
        name: "Leather Wallet",
        price: 1499,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93"
    },
    {
        id: 44,
        name: "Premium Sunglasses",
        price: 2299,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
    },
    {
        id: 45,
        name: "Travel Backpack",
        price: 3999,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/rucksack/2/x/z/expandable-travel-for-outdoor-sport-camping-hiking-bag-15-0-bl-original-imahna9cjce8zsxk.jpeg?q=90"
    },
    {
        id: 46,
        name: "Luxury Wrist Watch",
        price: 9999,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/watch/x/j/f/1-wwm-070707-walrus-men-original-imahjyb3r7wrfefz.jpeg?q=90"
    },
    {
        id: 47,
        name: "Laptop Sleeve Bag",
        price: 1799,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/bag/u/g/t/28-laptop-sleeve-case-and-charger-pouch-for-all-15-15-6-inch-original-imahhj8fxwzx4vrf.jpeg?q=90"
    },
    {
        id: 48,
        name: "Wireless Charging Dock",
        price: 2499,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90"
    },
    {
        id: 49,
        name: "Phone Protective Case",
        price: 699,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1601593346740-925612772716"
    },
    {
        id: 50,
        name: "Silver Bracelet",
        price: 1599,
        category: "accessories",
        image: "https://images.meesho.com/images/products/516359754/uabsn_512.avif?width=512"
    },
    {
        id: 51,
        name: "Luxury Perfume",
        price: 3299,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/shopsy-perfume/s/a/b/100-aqua-100-ml-unisex-luxury-long-lasting-aqua-perfume-for-men-original-imah8bngvegg7hhz.jpeg?q=90"
    },
    {
        id: 52,
        name: "Portable Travel Bottle",
        price: 599,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8"
    },
    {
        id: 53,
        name: "Designer Belt",
        price: 1299,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc"
    },
    {
        id: 54,
        name: "Fashion Cap",
        price: 799,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1521369909029-2afed882baee"
    },
    {
        id: 55,
        name: "Travel Duffel Bag",
        price: 4599,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        id: 56,
        name: "Elegant Necklace",
        price: 5499,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/necklace-chain/v/x/v/1-pbcn-01-necklace-lurenza-original-imahk8t5hbkhkfxu.jpeg?q=90"
    },
    {
        id: 57,
        name: "Portable Makeup Kit",
        price: 1999,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
        id: 58,
        name: "Fitness Gym Bag",
        price: 2499,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/sport-bag/m/h/g/my-red-gym-bag-with-gallon-bottle-with-wrist-band-and-gym-gloves-original-imahmg3jbysscy5q.jpeg?q=90"
    },
    {
        id: 59,
        name: "Premium Ring Set",
        price: 1899,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/ring/q/h/y/adjustable-2-cp-r-275a-ring-set-danesh-jewellers-original-imahndjzhcyh9bvd.jpeg?q=90"
    },
    {
        id: 60,
        name: "Stylish AirPods Case",
        price: 999,
        category: "accessories",
        image: "https://rukminim1.flixcart.com/image/1536/1536/xif0q/headphone-pouch-case/6/2/h/earbuds-case-for-earbuds-pro1-2-aifei-original-imahjtcyc3bzwpyp.jpeg?q=90"
    }

];

// App State Management (Initializes from localStorage if available)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productsContainer = document.getElementById('products-container');
const cartDrawer = document.getElementById('cart-drawer');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const closeModal = document.getElementById('close-modal');
const checkoutForm = document.getElementById('checkout-form');

// --- Render Functions ---

// Display products to UI
function displayProducts(productsToRender) {
    productsContainer.innerHTML = '';
    if(productsToRender.length === 0) {
        productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted);">No products found.</p>`;
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="product-price">₹${product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsContainer.appendChild(productCard);
    });
}

// Update local storage and recalculate values
function updateCartUI() {
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Total item counter
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Render cart entries
    cartItemsContainer.innerHTML = '';
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color: var(--text-muted); margin-top: 40px;">Your cart is empty</p>`;
    } else {
        cart.forEach(item => {
            totalPrice += item.price * item.quantity;
            const itemRow = document.createElement('div');
            itemRow.classList.add('cart-item');
            itemRow.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>₹${item.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
            `;
            cartItemsContainer.appendChild(itemRow);
        });
    }

    cartTotal.textContent = `₹${totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
}

// --- Cart Core Logic ---

window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
    toggleCartDrawer(true); // Open drawer instantly on add
};

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

window.changeQuantity = function(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
};

// --- View Control Mechanisms ---

function toggleCartDrawer(open) {
    if (open) {
        cartDrawer.classList.add('open');
        overlay.classList.add('show');
    } else {
        cartDrawer.classList.remove('open');
        overlay.classList.remove('show');
    }
}

// --- Search & Filters Interaction ---

function filterAndSearchProducts() {
    const searchVal = searchInput.value.toLowerCase();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;

    const filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchVal);
        const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

// --- Event Listeners ---

cartToggle.addEventListener('click', () => toggleCartDrawer(true));
closeCart.addEventListener('click', () => toggleCartDrawer(false));
overlay.addEventListener('click', () => {
    toggleCartDrawer(false);
    checkoutModal.classList.remove('show');
});

// Category Filter click events
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        filterAndSearchProducts();
    });
});

searchInput.addEventListener('input', filterAndSearchProducts);

// Checkout Steps
checkoutBtn.addEventListener('click', () => {
    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    toggleCartDrawer(false);
    checkoutModal.classList.add('show');
    overlay.classList.add('show');
});

closeModal.addEventListener('click', () => {
    checkoutModal.classList.remove('show');
    overlay.classList.remove('show');
});

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("🚀 Order simulated successfully! Your payment is processed.");
    cart = [];
    updateCartUI();
    checkoutModal.classList.remove('show');
    overlay.classList.remove('show');
    checkoutForm.reset();
});

// --- Initial Launch ---
displayProducts(products);
updateCartUI();
