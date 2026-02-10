const products = [
    {
        id: 1,
        name: "Elegant Silk Evening Gown",
        category: "dress",
        price: "$120.00",
        image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1000&auto=format&fit=crop",
        badge: "Trending"
    },
    {
        id: 2,
        name: "Hydrating Face Cream",
        category: "cream",
        price: "$35.00",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop",
        badge: "Best Seller"
    },
    {
        id: 3,
        name: "Organic Argan Oil Shampoo",
        category: "shampoo",
        price: "$22.00",
        image: "https://images.unsplash.com/photo-1585232561039-246e7f223f2f?q=80&w=1000&auto=format&fit=crop",
        badge: "Organic"
    },
    {
        id: 4,
        name: "Ultimate Makeup Palette",
        category: "makeup",
        price: "$55.00",
        image: "https://images.unsplash.com/photo-1596704017254-9b1b1b9e8d72?q=80&w=1000&auto=format&fit=crop",
        badge: "Limited"
    },
    {
        id: 5,
        name: "Summer Floral Midi Dress",
        category: "dress",
        price: "$48.00",
        image: "https://images.unsplash.com/photo-1589810635657-232948472d98?q=80&w=1000&auto=format&fit=crop",
        badge: ""
    },
    {
        id: 6,
        name: "Night Repair Serum & Cream",
        category: "cream",
        price: "$60.00",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=1000&auto=format&fit=crop",
        badge: "Night Care"
    },
    {
        id: 7,
        name: "Professional Matte Lipstick Set",
        category: "makeup",
        price: "$30.00",
        image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1000&auto=format&fit=crop",
        badge: "New Colors"
    },
    {
        id: 8,
        name: "Volumizing Hair Shampoo",
        category: "shampoo",
        price: "$18.00",
        image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=1000&auto=format&fit=crop",
        badge: ""
    }
];

const productContainer = document.getElementById('productjson-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartCountElement = document.querySelector('.cart-count');
let cartCount = 0;

// Render Products
function renderProducts(category = 'all') {
    productContainer.innerHTML = '';

    const filteredProducts = category === 'all'
        ? products
        : products.filter(product => product.category === category);

    if (filteredProducts.length === 0) {
        productContainer.innerHTML = '<p class="no-products">No products found in this category.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        // Badge logic (optional)
        const badgeHTML = product.badge ? `<span class="badge">${product.badge}</span>` : '';

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${badgeHTML}
                <div class="card-actions">
                    <button class="action-btn" onclick="addToCart(${product.id}, this)">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                    <button class="action-btn">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price}</div>
            </div>
        `;

        productContainer.appendChild(productCard);
    });
}

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to clicked
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');
        renderProducts(filterValue);
    });
});

// Add to Cart Simulation
function addToCart(id, btn) {
    cartCount++;
    cartCountElement.textContent = cartCount;

    // Simple animation feedback
    if (btn) {
        btn.classList.add('clicked');
        setTimeout(() => btn.classList.remove('clicked'), 200);

        // Add visual feedback like changing icon or color momentarily
        const icon = btn.querySelector('i');
        const originalClass = icon.className;
        icon.className = 'fas fa-check';
        setTimeout(() => {
            icon.className = originalClass;
        }, 1000);
    }

    console.log(`Product ${id} added to cart`);
}

// Category Cards Click Event
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        // Scroll to trending section
        document.getElementById('trending').scrollIntoView({ behavior: 'smooth' });

        // Trigger the filter button click
        // Match approximate category names (plural to singular mapping or direct match)
        let filterCat = 'all';
        if (category.includes('dress')) filterCat = 'dress';
        else if (category.includes('cream')) filterCat = 'cream';
        else if (category.includes('shampoo')) filterCat = 'shampoo';
        else if (category.includes('makeup')) filterCat = 'makeup';

        // Find corresponding button
        const targetBtn = document.querySelector(`.filter-btn[data-filter="${filterCat}"]`);
        if (targetBtn) targetBtn.click();
    });
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});
