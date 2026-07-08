// ==========================================================================
// SECTION 1: MASTER LAYOUT DOM ELEMENTS
// ==========================================================================
const menuToggle = document.getElementById("menuToggle");
const cartToggle = document.getElementById("cartToggle");
const closeCart = document.getElementById("closeCart");

const sidebar = document.getElementById("sidebar");
const cartPanel = document.getElementById("cartPanel");
const appLayout = document.getElementById("appLayout");

// ==========================================================================
// SECTION 2: SLIDING PANEL EVENT LISTENERS & INTERACTION TRIGGERS
// ==========================================================================
if (menuToggle && sidebar && appLayout) {
    menuToggle.addEventListener("click", (e) => {
        e.preventDefault();
        sidebar.classList.toggle("hidden");
        appLayout.classList.toggle("sidebar-hidden");
    });
}

if (cartToggle && cartPanel) {
    cartToggle.addEventListener("click", (e) => {
        e.preventDefault();
        cartPanel.classList.toggle("show");
    });
}

if (closeCart && cartPanel) {
    closeCart.addEventListener("click", (e) => {
        e.preventDefault();
        cartPanel.classList.remove("show");
    });
}

// Automatically close the cart panel when the user's cursor exits the boundary area
if (cartPanel) {
    cartPanel.addEventListener("mouseleave", () => {
        cartPanel.classList.remove("show");
    });
}

// AUTOMATIC OVERLAY DRAWER HOVER TRIGGER: Opens if mouse cursor comes near the right screen edge
window.addEventListener("mousemove", (e) => {
    if (cartPanel) {
        const activationTriggerBoundary = window.innerWidth - 30; // 30px active screen-edge hot-zone
        if (e.clientX > activationTriggerBoundary) {
            cartPanel.classList.add("show");
        }
    }
});

// ==========================================================================
// SECTION 3: REAL PRODUCT INVENTORY DATA WITH PREMIUM ECOMMERCE BADGES
// ==========================================================================
const allProducts = [
    // 1. MAKEUP
    { id: 1, name: "Matte Liquid Lipstick", tag: "Long-lasting Velvet Finish", category: "Makeup", imgSrc: "Стокове фото Creative cosmetic photo of red lipstick and smeared swatches of beauty product on a white background _ Adobe Stock.jpeg", bg: "#FBEFF0", price: 1500, badge: "🔥 Trending" },
    { id: 2, name: "Foundation Palette", tag: "Full Coverage Matte", category: "Makeup", imgSrc: "download (17).jpeg", bg: "#FBEFF0", price: 3200, badge: "NEW" },

    // 2. WATCHES
    { id: 3, name: "Classic Chronograph Watch", tag: "Silver Stainless Steel", category: "Watches", imgSrc: "download (18).jpeg", bg: "#EDEEF3", price: 14500, badge: "⭐⭐⭐⭐⭐" },
    { id: 4, name: "Minimalist Leather Watch", tag: "Rose Gold Quartz", category: "Watches", imgSrc: "Panerai Luminor PAM 386 Composite_ Huge By Choice _ WorldWatchReview.jpeg", bg: "#EDEDED", price: 8900, badge: "Best Seller" },

    // 3. MEN'S CLOTHING
    { id: 5, name: "Slim Fit Denim Jacket", tag: "Classic Vintage Blue", category: "Mens Clothing", imgSrc: "Denim Jackets Man Bomber Casual Slim Jeans Coat for Men Cargo Short Cl.jpeg", bg: "#EFEFEF", price: 4500, badge: "🔥 Trending" },
    { id: 6, name: "Premium Cotton Hoodie", tag: "Oversized Streetwear Black", category: "Mens Clothing", imgSrc: "UpStyled Crochet Tops.jpeg", bg: "#EFEFEF", price: 3500, badge: "30% OFF" },

    // 4. WOMEN'S CLOTHING
    { id: 7, name: "Pleated Floral Summer Dress", tag: "Lightweight Chiffon", category: "Womens Clothing", imgSrc: "Radiant in Rye and Other Favorite Tours - Design Chic.jpeg", bg: "#F5F1EC", price: 3999, badge: "Best Seller" },
    { id: 8, name: "High-Waisted Tailored Trousers", tag: "Elegant Office Fit", category: "Womens Clothing", imgSrc: "Lauren Ralph Lauren WOOL-BLEND TWILL WIDE-LEG PANT - Stoffhose - dark garnet_bordeaux - Zalando.jpeg", price: 2999, badge: "NEW" },

    // 5. PERFUME
    { id: 9, name: "Midnight Oud Eau De Parfum", tag: "100ml Luxury Woody Scent", category: "Perfume", imgSrc: "The Top 20 Sexy Men's Colognes (How To Smell Incredible In 2026).jpeg", bg: "#F3EEE8", price: 12500, badge: "🔥 Trending" },
    { id: 10, name: "Fresh Citrus Bloom", tag: "50ml Light Everyday Spray", category: "Perfume", imgSrc: "Dolce & Gabbana's Light Blue Dupe Perfume_ Citrus Marine - Dossier Perfumes.jpeg", price: 6800, badge: "30% OFF" },

    // 6. ELECTRONICS
    { id: 11, name: "Wireless Noise-Cancelling Earbuds", tag: "Smart Touch Controls", category: "Electronics", imgSrc: "What Makes AirPods Pro 2 the Best-Selling Wireless Earbuds on Amazon in 2025_.jpeg", bg: "#EDEEF3", price: 7500, badge: "⭐⭐⭐⭐⭐" },
    { id: 12, name: "MagSafe Wireless Power Bank", tag: "10,000mAh Fast Charging", category: "Electronics", imgSrc: "download (19).jpeg", price: 4200, badge: "NEW" },

    // 7. SHOES
    { id: 13, name: "Retro Urban Sneakers", tag: "Unisex Comfort Cushioned", category: "Shoes", imgSrc: "Nike Shoe.jpeg", bg: "#EDEEF3", price: 6500, badge: "🔥 Trending" },
    { id: 14, name: "Classic Leather Loafers", tag: "Handcrafted Formal Wear", category: "Shoes", imgSrc: "Men´s Shoes _ ZARA United Kingdom.jpeg", bg: "#EAEAE2", price: 7999, badge: "Best Seller" },

    // 8. SKINCARE
    { id: 15, name: "Hydrating Hyaluronic Acid Serum", tag: "Deep Moisture Boost", category: "Skincare", imgSrc: "I Tried The Ordinary's New Moisturizer — & It's Not For Everyone.jpeg", bg: "#F5F1EC", price: 2200, badge: "⭐⭐⭐⭐⭐" },
    { id: 16, name: "Soothing Aloe Vera Gel Cream", tag: "Calming Skin Barrier Repair", category: "Skincare", imgSrc: "🌿 PURE ALOE VERA.jpeg", price: 1850, badge: "30% OFF" }
];

// ==========================================================================
// SECTION 4: DISPLAY CARD RENDER ENGINE WITH ADVANCED SLIDE-UP BUTTONS
// ==========================================================================
function populateGrid(items) {
    const gridContainer = document.getElementById("mainStoreGrid");
    if (!gridContainer) return;

    if (items.length === 0) {
        gridContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center; padding: 60px 40px; color: var(--text-soft); font-family: var(--font-body);">
                <div style="font-size: 24px; margin-bottom: 8px;">🔍</div>
                No products found matching your luxury search preferences.
            </div>`;
        return;
    }

    gridContainer.innerHTML = items.map(product => {
        const visualContent = product.imgSrc
            ? `<img src="${product.imgSrc}" alt="${product.name}" style="width:100%; height:100%; object-fit:contain; border-radius:14px;">`
            : `<span style="font-size:12px; color:var(--text-soft); font-weight:600;">📷 Add Image</span>`;

        // Render standard premium badge overlays if they exist in the inventory database
        const badgeOverlay = product.badge
            ? `<div class="product-badge-overlay ${product.badge.includes('OFF') || product.badge.includes('🔥') ? 'hot' : ''}">${product.badge}</div>`
            : '';

        return `
            <div class="product animate-fade-in">
              ${badgeOverlay}
              <div class="thumb" style="background: ${product.bg || '#F6F7FB'}">${visualContent}</div>
              <h5>${product.name}</h5>
              <div class="cat-label">${product.tag}</div>
              <span class="price">Ksh ${product.price.toLocaleString()}</span>
              <button class="cart-add" data-id="${product.id}">🛒 Add to Cart</button>
            </div>
        `;
    }).join("");
}

// Initial main execution cycle run
populateGrid(allProducts);

// ==========================================================================
// SECTION 5: COMPLEX FILTER PILLS & RECONSTRUCTED LIVE CONTEXT SEARCH
// ==========================================================================
const storeGridTitle = document.getElementById("storeGridTitle");
const searchInput = document.getElementById("searchInput");

document.body.addEventListener("click", (e) => {
    // Check if user clicked on a structural sub-department pill or a sidebar department link
    const isPill = e.target.classList.contains("cat-pill");
    const isCircleCard = e.target.closest(".cat-circle-card");
    const isSidebarLink = e.target.closest(".nav a");

    if (isPill || isCircleCard || isSidebarLink) {
        let targetCategory = "";

        if (isPill) {
            targetCategory = e.target.textContent.trim();
            document.querySelectorAll(".cat-pill").forEach(pill => pill.classList.remove("active"));
            e.target.classList.add("active");
        } else if (isCircleCard) {
            targetCategory = isCircleCard.querySelector("span").textContent.trim();
            // Match pill highlights to circle selections seamlessly
            document.querySelectorAll(".cat-pill").forEach(pill => {
                pill.classList.remove("active");
                if (pill.textContent.trim().toLowerCase().replace(/\s+/g, '') === targetCategory.toLowerCase().replace(/\s+/g, '')) {
                    pill.classList.add("active");
                }
            });
        } else if (isSidebarLink) {
            // Support modern sidebar click transitions
            const labelSpan = isSidebarLink.querySelector(".label");
            if (!labelSpan) return;
            targetCategory = labelSpan.textContent.trim();
            if (targetCategory === "Wishlist" || targetCategory === "My Orders" || targetCategory === "Settings") return; // Bypass layout utilities

            document.querySelectorAll(".nav a").forEach(link => link.classList.remove("active"));
            isSidebarLink.classList.add("active");
        }

        if (searchInput) searchInput.value = "";

        // Standard dynamic evaluation filter array
        if (targetCategory === "All Products" || targetCategory === "Home") {
            if (storeGridTitle) storeGridTitle.textContent = "🔥 Trending Products";
            populateGrid(allProducts);
        } else {
            if (storeGridTitle) storeGridTitle.textContent = `${targetCategory}`;

            // Clean dynamic structural string converters for match parsing
            const normalizedTarget = targetCategory.toLowerCase().replace(/[^a-z]/g, '');
            const filtered = allProducts.filter(p => {
                const normalizedCategory = p.category.toLowerCase().replace(/[^a-z]/g, '');
                return normalizedCategory === normalizedTarget || (normalizedTarget === "men" && normalizedCategory === "mensclothing") || (normalizedTarget === "women" && normalizedCategory === "womensclothing");
            });
            populateGrid(filtered);
        }

        // Beautiful smooth auto-scrolling framework adjustment behavior
        if (storeGridTitle) {
            storeGridTitle.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }
});

if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        document.querySelectorAll(".cat-pill").forEach(pill => pill.classList.remove("active"));

        if (query === "") {
            if (storeGridTitle) storeGridTitle.textContent = "🔥 Trending Products";
            populateGrid(allProducts);
            return;
        }

        if (storeGridTitle) storeGridTitle.textContent = `Search Results for "${e.target.value}"`;
        const matched = allProducts.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.tag.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
        populateGrid(matched);
    });
}

// ==========================================================================
// SECTION 6: HIGH-END CARTS ENGINE WITH FLOATING ELONGATED HUD SYSTEMS
// ==========================================================================
let cart = [];

document.body.addEventListener("click", (e) => {
    if (e.target.classList.contains("cart-add")) {
        const btn = e.target;
        if (btn.classList.contains("loading")) return;

        const productId = parseInt(btn.getAttribute("data-id"));
        const product = allProducts.find(p => p.id === productId);
        if (!product) return;

        // Visual responsive user feedback transitions
        btn.classList.add("loading");
        btn.innerHTML = "✓ Added Successfully";

        const existing = cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        renderCart();

        setTimeout(() => {
            btn.classList.remove("loading");
            btn.innerHTML = "🛒 Add to Cart";
        }, 800);
    }
});

function renderCart() {
    const cartItemsContainer = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const totalContainer = document.getElementById("total");

    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = "";

    let currentTotal = 0;
    let totalItemsCount = 0;

    cart.forEach(item => {
        currentTotal += item.price * item.quantity;
        totalItemsCount += item.quantity;

        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.alignItems = "center";
        row.style.justifyContent = "space-between";
        row.style.background = "rgba(255, 255, 255, 0.05)";
        row.style.border = "1px solid rgba(255, 255, 255, 0.08)";
        row.style.padding = "12px 10px";
        row.style.borderRadius = "12px";
        row.style.fontSize = "13px";
        row.style.marginBottom = "10px";

        const cartImageContent = item.imgSrc
            ? `<img src="${item.imgSrc}" style="width:100%; height:100%; object-fit:cover; border-radius:6px;">`
            : `📦`;

        row.innerHTML = `
            <div style="display:flex; align-items:center; gap:12px; width:82%;">
                <div style="width:40px; height:40px; background:${item.bg || 'rgba(255,255,255,0.1)'}; border-radius:8px; display:flex; align-items:center; justify-content:center; overflow:hidden; flex-shrink:0;">
                    ${cartImageContent}
                </div>
                <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                    <div style="font-weight:700; color:var(--text); overflow:hidden; text-overflow:ellipsis;">${item.name}</div>
                    <div style="color:var(--text-soft); font-family:var(--font-price); font-size:11.5px; margin-top:1px;">Ksh ${item.price.toLocaleString()} x ${item.quantity}</div>
                </div>
            </div>
            <button class="remove-item" data-id="${item.id}" style="background:none; border:none; color:var(--danger); font-weight:700; cursor:pointer; padding:4px 6px; font-size:14px;">✕</button>
        `;
        cartItemsContainer.appendChild(row);
    });

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="color:var(--text-soft); text-align:center; padding:50px 0; font-size:13px; font-family:var(--font-body);">
                <div style="font-size:26px; margin-bottom:6px;">🛒</div>
                Your premium cart drawer is empty.
            </div>`;
    }

    if (cartCount) cartCount.textContent = totalItemsCount;
    if (totalContainer) totalContainer.textContent = `Ksh ${currentTotal.toLocaleString()}`;

    // Manage Extended Floating Bubble Indicators updates
    const outerBadge = document.getElementById("cartBadge");
    const cartBubble = document.getElementById("cartToggle");

    if (outerBadge && cartBubble) {
        const previousCount = parseInt(outerBadge.textContent || "0");
        outerBadge.textContent = totalItemsCount;

        // Soft elastic snap animation triggers on update values
        if (totalItemsCount > previousCount) {
            cartBubble.classList.remove("cart-bounce");
            void cartBubble.offsetWidth; // Force layout reflow calculation
            cartBubble.classList.add("cart-bounce");

            setTimeout(() => {
                cartBubble.classList.remove("cart-bounce");
            }, 450);
        }
    }
}

document.body.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-item")) {
        const productId = parseInt(e.target.getAttribute("data-id"));
        cart = cart.filter(item => item.id !== productId);
        renderCart();
    }
});

// ==========================================================================
// SECTION 7: INTERFACE THEME SWITCHER ENGINE WITH LOCALSTORAGE STORAGE
// ==========================================================================
const themeButton = document.getElementById("themeToggle");

// Check and verify if dark theme settings were previously saved by the visitor
if (localStorage.getItem("premium-store-theme") === "dark-mode") {
    document.body.classList.add("dark-mode");
    if (themeButton) themeButton.textContent = "☀️ Light Mode";
}

if (themeButton) {
    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "☀️ Light Mode";
            localStorage.setItem("premium-store-theme", "dark-mode");
        } else {
            themeButton.textContent = "🌙 Dark Mode";
            localStorage.setItem("premium-store-theme", "light-mode");
        }
    });
}