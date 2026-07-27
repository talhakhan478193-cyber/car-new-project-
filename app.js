// ==========================================================================
// VELOCITY AUTOMOTIVE PORTAL - Main Application Logic & Telemetry Simulator
// ==========================================================================

// Active Fleet Database
const FLEET = [
    {
        id: 'porsche-911-gt3',
        brand: 'Porsche',
        title: 'Porsche 911 GT3 RS',
        category: 'sports',
        categoryName: 'Supercar',
        price: 450,
        originalPrice: 550,
        rating: 4.9,
        reviewsCount: 142,
        icon: 'fa-solid fa-crown',
        badge: 'TRACK EXCLUSIVE',
        description: 'Track-focused performance icon featuring an active aerodynamics rear wing and naturally-aspirated flat-six.',
        techStack: ['Gasoline', '7-Speed PDK', '518 HP', 'Rear-Wheel Drive'],
        drivetrain: 'Gasoline',
        location: 'Miami',
        version: '992 GT3 RS',
        lastUpdated: '2026',
        salesCount: 320,
        speed: 197,
        accel: '3.0s',
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 'tesla-roadster',
        brand: 'Tesla',
        title: 'Tesla Roadster Space Ed.',
        category: 'electric',
        categoryName: 'Electric Supercar',
        price: 550,
        originalPrice: 699,
        rating: 5.0,
        reviewsCount: 98,
        icon: 'fa-solid fa-bolt',
        badge: 'META-EDITION',
        description: 'Next-generation all-electric supercar shattering acceleration records with tri-motor torque vectoring.',
        techStack: ['Electric (EV)', 'Single-Ratio', '1000+ HP', 'All-Wheel Drive'],
        drivetrain: 'Electric',
        location: 'Los Angeles',
        version: 'Roadster V2',
        lastUpdated: '2026',
        salesCount: 180,
        speed: 250,
        accel: '1.9s',
        image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 'audi-rs-etron',
        brand: 'Audi',
        title: 'Audi RS e-tron GT',
        category: 'electric',
        categoryName: 'Hyper Sedan',
        price: 380,
        originalPrice: 450,
        rating: 4.8,
        reviewsCount: 76,
        icon: 'fa-solid fa-ring',
        badge: 'DAILY LUXURY',
        description: 'Stunning luxury electric grand tourer merging futuristic architecture with dual-motor power grids.',
        techStack: ['Electric (EV)', '2-Speed Auto', '637 HP', 'Quattro AWD'],
        drivetrain: 'Electric',
        location: 'Los Angeles',
        version: 'e-tron GT Pro',
        lastUpdated: '2025',
        salesCount: 290,
        speed: 155,
        accel: '3.1s',
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 'lamborghini-urus',
        brand: 'Lamborghini',
        title: 'Lamborghini Urus Perf.',
        category: 'suv',
        categoryName: 'Premium SUV',
        price: 480,
        originalPrice: 580,
        rating: 4.9,
        reviewsCount: 115,
        icon: 'fa-solid fa-gem',
        badge: 'HYPER-SUV',
        description: 'Supercar dynamics fused with off-road utility. Features a carbon composite styling and twin-turbo V8.',
        techStack: ['Gasoline', '8-Speed Auto', '657 HP', 'All-Wheel Drive'],
        drivetrain: 'Gasoline',
        location: 'Miami',
        version: 'Urus Performante',
        lastUpdated: '2026',
        salesCount: 410,
        speed: 190,
        accel: '3.3s',
        image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 'bmw-m5-cs',
        brand: 'BMW',
        title: 'BMW M5 CS Competition',
        category: 'sedan',
        categoryName: 'Hyper Sedan',
        price: 320,
        originalPrice: 390,
        rating: 4.7,
        reviewsCount: 64,
        icon: 'fa-solid fa-cube',
        badge: 'FAST LANE',
        description: 'Peak performance executive sedan featuring carbon bucket interiors, carbon-ceramic brakes, and M xDrive.',
        techStack: ['Gasoline', '8-Speed M-Steptronic', '627 HP', 'xDrive AWD'],
        drivetrain: 'Gasoline',
        location: 'New York',
        version: 'M5 CS',
        lastUpdated: '2026',
        salesCount: 220,
        speed: 190,
        accel: '2.9s',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 'defender-v8',
        brand: 'Land Rover',
        title: 'Defender V8 Carpathian',
        category: 'suv',
        categoryName: 'Premium SUV',
        price: 290,
        originalPrice: 340,
        rating: 4.7,
        reviewsCount: 52,
        icon: 'fa-solid fa-truck-monster',
        badge: 'OFFROAD VIBES',
        description: 'Ultimate premium off-road explorer equipped with supercharged V8 power, air suspension, and rugged styling.',
        techStack: ['Gasoline', '8-Speed Auto', '518 HP', 'Four-Wheel Drive'],
        drivetrain: 'Gasoline',
        location: 'Miami',
        version: 'Defender 110 V8',
        lastUpdated: '2026',
        salesCount: 150,
        speed: 149,
        accel: '4.9s',
        image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 'hyundai-ioniq5n',
        brand: 'Hyundai',
        title: 'Hyundai Ioniq 5 N Performance',
        category: 'electric',
        categoryName: 'Electric Crossover',
        price: 199,
        originalPrice: 249,
        rating: 4.8,
        reviewsCount: 43,
        icon: 'fa-solid fa-battery-half',
        badge: 'ELECTRIC FUN',
        description: 'High-performance electric crossover with active sound generation, dual motor AWD, and simulated shift dynamics.',
        techStack: ['Electric (EV)', 'Single-Ratio (Sim Shift)', '641 HP', 'All-Wheel Drive'],
        drivetrain: 'Electric',
        location: 'New York',
        version: 'Ioniq 5 N',
        lastUpdated: '2026',
        salesCount: 90,
        speed: 162,
        accel: '3.4s',
        image: 'https://images.unsplash.com/photo-1669894451000-8451c09930f7?auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 'nissan-gtr-nismo',
        brand: 'Nissan',
        title: 'Nissan GT-R Nismo Performance',
        category: 'sports',
        categoryName: 'Supercar',
        price: 420,
        originalPrice: 510,
        rating: 4.9,
        reviewsCount: 104,
        icon: 'fa-solid fa-compass-drafting',
        badge: 'GODZILLA ACTIVE',
        description: 'Track-ready aerodynamic refinements by Nismo, carbon body paneling, twin-turbo V6, and advanced ATTESA AWD.',
        techStack: ['Gasoline', '6-Speed Dual-Clutch', '600 HP', 'ATTESA AWD'],
        drivetrain: 'Gasoline',
        location: 'New York',
        version: 'R35 Nismo',
        lastUpdated: '2026',
        salesCount: 190,
        speed: 196,
        accel: '2.7s',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80'
    }
];

// Showroom Configurator Profiles
const CONFIG_PROFILES = {
    porsche: {
        name: 'Porsche 911 GT3 RS',
        horsepower: '830 HP',
        accel: '2.4s',
        vmax: '218 MPH',
        defaultColor: '#ff2d55'
    },
    tesla: {
        name: 'Tesla Roadster Space Ed.',
        horsepower: '1200 HP',
        accel: '1.1s',
        vmax: '262 MPH',
        defaultColor: '#00f2fe'
    },
    audi: {
        name: 'Audi R8 V10 Performance',
        horsepower: '900 HP',
        accel: '2.8s',
        vmax: '225 MPH',
        defaultColor: '#9d4edd'
    }
};

// Global App State
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'popular';

// Fleet filters (Hero search panel)
let filterState = {
    brand: 'all',
    price: 'all',
    drivetrain: 'all',
    location: 'all'
};

// Configurator selections
let configState = {
    model: 'porsche',
    color: '#ff2d55',
    rim: 'sport',
    caliper: '#ff2d55',
    underglow: true
};

// Booking Hangar List (Cart equivalent)
let activeBookings = [];
let appliedDiscount = 0; // percentage

// Virtual Simulator Telemetry state
let simState = {
    engineOn: false,
    gear: 'P', // P, N, 1, 2, 3, 4, 5, 6, 7
    rpm: 0,
    speed: 0,
    throttle: 0,
    temp: 90,
    pedalGasDepressed: false,
    pedalBrakeDepressed: false
};

// Web Audio API engine sound synthesis
let audioCtx = null;
let engineOsc = null;
let engineFilter = null;
let engineGain = null;
let simInterval = null;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const categoryTabs = document.getElementById('categoryTabs');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const sortSelect = document.getElementById('sortSelect');

// Booking Drawer Elements
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartCount = document.getElementById('cartCount');
const drawerCartCount = document.getElementById('drawerCartCount');
const cartItemsList = document.getElementById('cartItemsList');
const cartSubtotal = document.getElementById('cartSubtotal');
const discountRow = document.getElementById('discountRow');
const cartDiscount = document.getElementById('cartDiscount');
const cartTotal = document.getElementById('cartTotal');
const promoInput = document.getElementById('promoInput');
const applyPromoBtn = document.getElementById('applyPromoBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

// Product Modal Elements
const productModal = document.getElementById('productModal');
const productModalOverlay = document.getElementById('productModalOverlay');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalContent = document.getElementById('modalContent');

// Mobile Nav Toggle
const mobileToggle = document.getElementById('mobileToggle');
const mainNav = document.getElementById('mainNav');

// Search Overlay Elements
const searchOverlay = document.getElementById('searchOverlay');
const openSearchBtn = document.getElementById('openSearchBtn');
const closeSearchBtn = document.getElementById('closeSearchBtn');
const overlaySearchInput = document.getElementById('overlaySearchInput');

// Configurator Elements
const svgCarPaint = document.getElementById('svgCarPaint');
const svgFrontRim = document.getElementById('svgFrontRim');
const svgRearRim = document.getElementById('svgRearRim');
const underglowGlow = document.getElementById('underglowGlow');
const toggleUnderglow = document.getElementById('toggleUnderglow');
const customBookBtn = document.getElementById('customBookBtn');

// Simulator DOM Elements
const hudSimCar = document.getElementById('hudSimCar');
const simSpeed = document.getElementById('simSpeed');
const simRpm = document.getElementById('simRpm');
const simGear = document.getElementById('simGear');
const simTemp = document.getElementById('simTemp');
const simThrottle = document.getElementById('simThrottle');
const simLogs = document.getElementById('simLogs');
const simEngineBtn = document.getElementById('simEngineBtn');
const simShiftDown = document.getElementById('simShiftDown');
const simShiftUp = document.getElementById('simShiftUp');
const simBrakeBtn = document.getElementById('simBrakeBtn');
const simGasBtn = document.getElementById('simGasBtn');
const speedGaugeFill = document.getElementById('speedGaugeFill');
const rpmGaugeFill = document.getElementById('rpmGaugeFill');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    renderFleet();
    initEventListeners();
    initFaqAccordion();
    initMobileAppMockup();
});

// Render Active Fleet Catalog Grid
function renderFleet() {
    let filtered = FLEET.filter(car => {
        // Hero Search Panel filters
        const matchesBrand = (filterState.brand === 'all') || (car.brand.toLowerCase() === filterState.brand.toLowerCase());
        
        let matchesPrice = true;
        if (filterState.price === 'low') {
            matchesPrice = car.price < 200;
        } else if (filterState.price === 'medium') {
            matchesPrice = car.price >= 200 && car.price <= 350;
        } else if (filterState.price === 'high') {
            matchesPrice = car.price > 350;
        }

        const matchesDrivetrain = (filterState.drivetrain === 'all') || (car.drivetrain.toLowerCase() === filterState.drivetrain.toLowerCase());
        const matchesLocation = (filterState.location === 'all') || (car.location.toLowerCase() === filterState.location.toLowerCase());

        // Subcategory filter (Category tabs)
        const matchesCategory = (currentCategory === 'all') || (car.category === currentCategory);

        // Text search match
        const matchesText = car.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
                            car.brand.toLowerCase().includes(currentSearch.toLowerCase()) ||
                            car.description.toLowerCase().includes(currentSearch.toLowerCase());

        return matchesBrand && matchesPrice && matchesDrivetrain && matchesLocation && matchesCategory && matchesText;
    });

    // Sorting
    if (currentSort === 'popular') {
        filtered.sort((a, b) => b.salesCount - a.salesCount);
    } else if (currentSort === 'speed') {
        filtered.sort((a, b) => b.speed - a.speed);
    } else if (currentSort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 4.5rem 1.5rem;" class="glass-panel">
                <i class="fa-solid fa-car-burst" style="font-size: 3rem; color: var(--text-dim); margin-bottom: 1rem;"></i>
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">No active fleet models matching query</h3>
                <p style="color: var(--text-muted); font-size: 0.95rem;">Try resetting search terms, categories, or filtering parameters.</p>
                <button class="btn btn-primary btn-sm" onclick="resetAllFilters()" style="margin-top: 1.25rem;">
                    Reset Dashboard
                </button>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filtered.map(car => `
        <div class="product-card glass-panel" data-id="${car.id}">
            <div class="card-banner">
                <img src="${car.image}" alt="${car.title}" loading="lazy">
                <span class="badge badge-accent card-badge">${car.badge}</span>
                
                <div class="card-actions-overlay">
                    <button class="btn btn-sm btn-primary" onclick="openCarModal('${car.id}')">
                        <i class="fa-solid fa-eye"></i> Specs Sheet
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="addBooking('${car.id}')">
                        <i class="fa-solid fa-key"></i> Book Drive
                    </button>
                </div>
            </div>

            <div class="card-body">
                <div class="card-meta">
                    <span><i class="${car.icon} text-accent"></i> ${car.brand}</span>
                    <span><i class="fa-solid fa-bolt text-accent"></i> ${car.drivetrain}</span>
                </div>

                <h3 class="card-title" onclick="openCarModal('${car.id}')" style="cursor: pointer;">${car.title}</h3>
                <p class="card-description">${car.description}</p>

                <div class="card-tags">
                    ${car.techStack.map(stat => `<span class="tech-tag">${stat}</span>`).join('')}
                </div>

                <div class="card-footer">
                    <div class="price-box">
                        <span class="price-current">$${car.price}</span>
                        <span class="price-unit">/ Day start</span>
                    </div>
                    <button class="add-cart-btn" onclick="addBooking('${car.id}')" title="Book this car">
                        <i class="fa-solid fa-key"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Reset Catalog Dashboard Filters
window.resetAllFilters = function() {
    currentCategory = 'all';
    currentSearch = '';
    searchInput.value = '';
    clearSearchBtn.hidden = true;

    filterState = {
        brand: 'all',
        price: 'all',
        drivetrain: 'all',
        location: 'all'
    };

    // Reset dropdown inputs
    document.getElementById('filterBrand').value = 'all';
    document.getElementById('filterPrice').value = 'all';
    document.getElementById('filterType').value = 'all';
    document.getElementById('filterLocation').value = 'all';

    // Reset active tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === 'all');
    });

    renderFleet();
    showToast('Dashboard filtering systems calibrated & reset.');
};

// Event Listeners Configuration
function initEventListeners() {
    // Hero Search Panel Finds Button
    document.getElementById('heroSearchBtn').addEventListener('click', () => {
        filterState.brand = document.getElementById('filterBrand').value;
        filterState.price = document.getElementById('filterPrice').value;
        filterState.drivetrain = document.getElementById('filterType').value;
        filterState.location = document.getElementById('filterLocation').value;
        
        renderFleet();
        showToast('Scanning active hangar bay coordinates...');
        
        // Scroll smoothly to Fleet listings grid
        document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
    });

    // Category Tabs click listeners
    categoryTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.dataset.category;
            renderFleet();
        }
    });

    // Text Input Filtering
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        clearSearchBtn.hidden = currentSearch === '';
        renderFleet();
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        currentSearch = '';
        clearSearchBtn.hidden = true;
        renderFleet();
    });

    // Sort Selection dropdown
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderFleet();
    });

    // Drawer Toggles
    cartBtn.addEventListener('click', openDrawer);
    closeCartBtn.addEventListener('click', closeDrawer);
    cartOverlay.addEventListener('click', closeDrawer);

    // Modal Closure events
    closeModalBtn.addEventListener('click', closeCarModal);
    productModalOverlay.addEventListener('click', closeCarModal);

    // Apply Booking Promo Code
    applyPromoBtn.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();
        if (code === 'DRIVE15') {
            appliedDiscount = 15;
            showToast('Discount Code DRIVE15 applied (15% off rate)!');
            updateCartUI();
        } else if (code === '') {
            showToast('Enter code sequence.');
        } else {
            showToast('Telemetry warning: Invalid promo code.');
        }
    });

    // Booking Checkout trigger
    checkoutBtn.addEventListener('click', () => {
        if (activeBookings.length === 0) {
            showToast('Booking hangar is empty.');
            return;
        }

        const checkoutTotal = cartTotal.textContent;
        activeBookings = [];
        appliedDiscount = 0;
        promoInput.value = '';
        updateCartUI();
        closeDrawer();

        showToast(`🎉 Secure Booking Verified (${checkoutTotal})! Digital keys transmitted.`);
    });

    // Select Subscription Plan trigger buttons
    document.querySelectorAll('.select-plan-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plan = e.target.dataset.plan;
            const price = parseFloat(e.target.dataset.price);

            // Add plan as a virtual item
            const item = {
                id: `membership-${plan.toLowerCase().replace(/\s+/g, '-')}`,
                title: plan,
                price: price,
                icon: 'fa-solid fa-address-card',
                drivetrain: 'Active Member',
                brand: 'Velocity Club'
            };

            activeBookings.push(item);
            updateCartUI();
            openDrawer();
            showToast(`${plan} activated inside secure checkout.`);
        });
    });

    // Full Screen Search Overlay triggers
    openSearchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        overlaySearchInput.focus();
    });

    closeSearchBtn.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
    });

    // Overlay Search Input trigger
    overlaySearchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        searchInput.value = currentSearch;
        clearSearchBtn.hidden = currentSearch === '';
        renderFleet();
    });

    // Overlay Suggestions search tags
    document.querySelectorAll('.suggest-tag').forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.preventDefault();
            const text = e.target.textContent;
            overlaySearchInput.value = text;
            currentSearch = text;
            searchInput.value = text;
            clearSearchBtn.hidden = false;
            renderFleet();
            searchOverlay.classList.remove('active');
            document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Mobile Navigation Drawer Toggle
    mobileToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Navigation links dynamic smooth scroll
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
        });
    });

    // Newsletter Submission logic
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = e.target.querySelector('input');
        showToast(`Secure link sent: ${input.value} added to telemetry alerts.`);
        input.value = '';
    });

    // -------------------------------------------------------------
    // Showroom Customizer Controls
    // -------------------------------------------------------------
    
    // Model Selection Buttons
    document.querySelectorAll('.config-model-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.config-model-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            configState.model = e.target.dataset.model;
            updateShowroomModel();
        });
    });

    // Color Swatch pickers
    document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.addEventListener('click', (e) => {
            document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
            e.target.classList.add('active');
            configState.color = e.target.dataset.color;
            updateShowroomPaint();
        });
    });

    // Rim types selector
    document.querySelectorAll('.rims-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.rims-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            configState.rim = e.target.dataset.rim;
            updateShowroomRims();
        });
    });

    // Caliper color buttons
    document.querySelectorAll('.caliper-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.caliper-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            configState.caliper = e.target.dataset.color;
            updateShowroomCaliper();
        });
    });

    // Underglow Switcher checkbox
    toggleUnderglow.addEventListener('change', (e) => {
        configState.underglow = e.target.checked;
        updateShowroomPaint();
    });

    // Custom Spec Book Button
    customBookBtn.addEventListener('click', () => {
        const specName = CONFIG_PROFILES[configState.model].name;
        
        const customizedCar = {
            id: `custom-${configState.model}-${Date.now()}`,
            title: `Custom ${specName}`,
            price: 520, // Premium customized rate
            brand: 'Metaverse Custom',
            drivetrain: 'Modified',
            icon: 'fa-solid fa-wand-magic-sparkles',
            customSpec: {
                paint: configState.color,
                rim: configState.rim,
                caliper: configState.caliper
            }
        };

        activeBookings.push(customizedCar);
        updateCartUI();
        openDrawer();
        showToast(`Locked spec: Custom ${specName} added to checkout.`);
    });

    // -------------------------------------------------------------
    // Virtual Drive Simulator Controls
    // -------------------------------------------------------------
    simEngineBtn.addEventListener('click', toggleSimEngine);
    simShiftUp.addEventListener('click', () => shiftSimGear(1));
    simShiftDown.addEventListener('click', () => shiftSimGear(-1));

    // Gas Pedal Actions
    simGasBtn.addEventListener('mousedown', () => { simState.pedalGasDepressed = true; });
    simGasBtn.addEventListener('mouseup', () => { simState.pedalGasDepressed = false; });
    simGasBtn.addEventListener('mouseleave', () => { simState.pedalGasDepressed = false; });
    simGasBtn.addEventListener('touchstart', (e) => { e.preventDefault(); simState.pedalGasDepressed = true; });
    simGasBtn.addEventListener('touchend', (e) => { e.preventDefault(); simState.pedalGasDepressed = false; });

    // Brake Pedal Actions
    simBrakeBtn.addEventListener('mousedown', () => { simState.pedalBrakeDepressed = true; });
    simBrakeBtn.addEventListener('mouseup', () => { simState.pedalBrakeDepressed = false; });
    simBrakeBtn.addEventListener('mouseleave', () => { simState.pedalBrakeDepressed = false; });
    simBrakeBtn.addEventListener('touchstart', (e) => { e.preventDefault(); simState.pedalBrakeDepressed = true; });
    simBrakeBtn.addEventListener('touchend', (e) => { e.preventDefault(); simState.pedalBrakeDepressed = false; });

    // Gamepad Visual click simulation helpers
    const bindGamepadButton = (id, actionDown, actionUp) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener('mousedown', actionDown);
        btn.addEventListener('mouseup', actionUp);
        btn.addEventListener('mouseleave', actionUp);
        btn.addEventListener('touchstart', (e) => { e.preventDefault(); actionDown(); });
        btn.addEventListener('touchend', (e) => { e.preventDefault(); actionUp(); });
    };

    // A-Button maps to throttle pedal
    bindGamepadButton('gp-a', () => { simState.pedalGasDepressed = true; document.getElementById('gp-a').classList.add('active'); }, () => { simState.pedalGasDepressed = false; document.getElementById('gp-a').classList.remove('active'); });
    // B-Button maps to brake pedal
    bindGamepadButton('gp-b', () => { simState.pedalBrakeDepressed = true; document.getElementById('gp-b').classList.add('active'); }, () => { simState.pedalBrakeDepressed = false; document.getElementById('gp-b').classList.remove('active'); });
    // Y-Button maps to shift up
    bindGamepadButton('gp-y', () => { shiftSimGear(1); document.getElementById('gp-y').classList.add('active'); }, () => { document.getElementById('gp-y').classList.remove('active'); });
    // X-Button maps to shift down
    bindGamepadButton('gp-x', () => { shiftSimGear(-1); document.getElementById('gp-x').classList.add('active'); }, () => { document.getElementById('gp-x').classList.remove('active'); });

    // Keyboard controls mapping
    window.addEventListener('keydown', (e) => {
        // Only trigger if simulator is visible in viewport context
        const rect = document.getElementById('simulator').getBoundingClientRect();
        const visible = rect.top < window.innerHeight && rect.bottom >= 0;
        if (!visible) return;

        if (e.key === 'w' || e.key === 'ArrowUp') {
            e.preventDefault();
            simState.pedalGasDepressed = true;
            simGasBtn.classList.add('pedal-depressed');
        } else if (e.key === 's' || e.key === 'ArrowDown') {
            e.preventDefault();
            simState.pedalBrakeDepressed = true;
            simBrakeBtn.classList.add('pedal-depressed');
        } else if (e.key === 'e' || e.key === ' ') {
            e.preventDefault();
            toggleSimEngine();
        } else if (e.key === 'd' || e.key === 'ArrowRight') {
            e.preventDefault();
            shiftSimGear(1);
        } else if (e.key === 'a' || e.key === 'ArrowLeft') {
            e.preventDefault();
            shiftSimGear(-1);
        }
    });

    window.addEventListener('keyup', (e) => {
        if (e.key === 'w' || e.key === 'ArrowUp') {
            simState.pedalGasDepressed = false;
            simGasBtn.classList.remove('pedal-depressed');
        } else if (e.key === 's' || e.key === 'ArrowDown') {
            simState.pedalBrakeDepressed = false;
            simBrakeBtn.classList.remove('pedal-depressed');
        }
    });
}

// -----------------------------------------------------------------
// Showroom Configurations Rendering helpers
// -----------------------------------------------------------------
function updateShowroomModel() {
    const profile = CONFIG_PROFILES[configState.model];
    
    // Update labels and HUD
    document.getElementById('customModelName').textContent = profile.name;
    document.getElementById('hudHorsepower').textContent = profile.horsepower;
    document.getElementById('hudAccel').textContent = profile.accel;
    document.getElementById('hudVmax').textContent = profile.vmax;

    // Reset paint swatch colors matching base profile defaults
    configState.color = profile.defaultColor;
    
    // Sync active color swatch in UI
    document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.classList.toggle('active', swatch.dataset.color === profile.defaultColor);
    });

    // Update simulator active profile car name
    hudSimCar.textContent = `${profile.name.toUpperCase()} SIM`;

    updateShowroomPaint();
    updateShowroomRims();
    
    showToast(`Loaded specs sheet base: ${profile.name}`);
}

function updateShowroomPaint() {
    svgCarPaint.setAttribute('fill', configState.color);
    
    if (configState.underglow) {
        underglowGlow.style.background = configState.color;
        underglowGlow.style.opacity = '0.7';
    } else {
        underglowGlow.style.opacity = '0';
    }
}

function updateShowroomRims() {
    const rimType = configState.rim;
    const caliperColor = configState.caliper;

    // Build absolute coordinates wheel elements
    const getRimHTML = (centerX, centerY, calX, calY) => {
        let spokes = '';
        if (rimType === 'sport') {
            spokes = `
                <line x1="${centerX}" y1="${centerY - 42}" x2="${centerX}" y2="${centerY + 42}" />
                <line x1="${centerX - 42}" y1="${centerY}" x2="${centerX + 42}" y2="${centerY}" />
                <line x1="${centerX - 30}" y1="${centerY - 30}" x2="${centerX + 30}" y2="${centerY + 30}" />
                <line x1="${centerX - 30}" y1="${centerY + 30}" x2="${centerX + 30}" y2="${centerY - 30}" />
                <circle cx="${centerX}" cy="${centerY}" r="10" fill="#0a0c10" stroke="#94a3b8" stroke-width="2" />
            `;
        } else if (rimType === 'aero') {
            spokes = `
                <circle cx="${centerX}" cy="${centerY}" r="38" fill="none" stroke="#64748b" stroke-width="6" />
                <circle cx="${centerX}" cy="${centerY}" r="30" fill="none" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10, 5" />
                <line x1="${centerX}" y1="${centerY - 42}" x2="${centerX}" y2="${centerY + 42}" />
                <line x1="${centerX - 42}" y1="${centerY}" x2="${centerX + 42}" y2="${centerY}" />
                <circle cx="${centerX}" cy="${centerY}" r="10" fill="#0a0c10" stroke="#94a3b8" stroke-width="2" />
            `;
        } else { // retro
            spokes = `
                <circle cx="${centerX}" cy="${centerY}" r="38" fill="#475569" stroke="#94a3b8" stroke-width="2" />
                <circle cx="${centerX}" cy="${centerY}" r="20" fill="#1e293b" stroke="#334155" stroke-width="3" />
                <circle cx="${centerX}" cy="${centerY}" r="6" fill="#0f172a" />
            `;
        }
        
        const caliper = `<path d="M${calX},${calY} Q${calX + 10},${calY - 12} L${calX + 24},${calY - 6}" stroke="${caliperColor}" stroke-width="6" fill="none" />`;
        return spokes + caliper;
    };

    svgRearRim.innerHTML = getRimHTML(760, 280, 728, 260);
    svgFrontRim.innerHTML = getRimHTML(380, 280, 348, 260);
}

function updateShowroomCaliper() {
    updateShowroomRims();
}

// -----------------------------------------------------------------
// Virtual Test Drive Simulator System (Web Audio Engine)
// -----------------------------------------------------------------
function toggleSimEngine() {
    if (!simState.engineOn) {
        // Start engine
        simState.engineOn = true;
        simState.gear = 'N';
        simState.rpm = 800; // Idle RPM
        simState.speed = 0;
        simEngineBtn.classList.add('engine-active');
        simEngineBtn.querySelector('span').textContent = 'ENGINE OFF';

        logToTerminal('[SYSTEM] Igniting telemetry core node...');
        logToTerminal('[SYSTEM] Twin-Turbo compression active. Coolant: 90°C.');
        logToTerminal('[AUDIO] Synthesizing engine acoustics channel...');

        initEngineAudio();
        startSimTickLoop();
    } else {
        // Shutdown engine
        simState.engineOn = false;
        simState.gear = 'P';
        simState.rpm = 0;
        simState.speed = 0;
        simState.throttle = 0;
        simEngineBtn.classList.remove('engine-active');
        simEngineBtn.querySelector('span').textContent = 'ENGINE START';

        logToTerminal('[SYSTEM] Gearing set to PARK. Ignition killed.');
        logToTerminal('[AUDIO] Discharging engine output channels.');

        stopEngineAudio();
        stopSimTickLoop();
        updateSimUI();
    }
}

// Web Audio API engine sound node setup
function initEngineAudio() {
    try {
        window.AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();

        // High frequency growl oscillator
        engineOsc = audioCtx.createOscillator();
        engineOsc.type = 'sawtooth';

        // Filters to remove high harshness and shape engine note
        engineFilter = audioCtx.createBiquadFilter();
        engineFilter.type = 'lowpass';
        
        engineGain = audioCtx.createGain();

        // Initial pitch frequency matching idle RPM
        const startFreq = 30 + (simState.rpm / 8000) * 120;
        engineOsc.frequency.setValueAtTime(startFreq, audioCtx.currentTime);

        // Lower volume level so it isn't deafening
        engineGain.gain.setValueAtTime(0.04, audioCtx.currentTime);

        // Nodes linking path
        engineOsc.connect(engineFilter);
        engineFilter.connect(engineGain);
        engineGain.connect(audioCtx.destination);

        // Start oscillator
        engineOsc.start(0);
    } catch (e) {
        logToTerminal('[SYSTEM] Audio context warning: Browser blocked Web Audio synthesis.');
    }
}

function stopEngineAudio() {
    if (engineOsc) {
        try {
            engineOsc.stop();
            engineOsc.disconnect();
        } catch(e) {}
        engineOsc = null;
    }
    if (audioCtx) {
        try {
            audioCtx.close();
        } catch(e) {}
        audioCtx = null;
    }
}

// Shift gears (climb P-N-1-7)
function shiftSimGear(direction) {
    if (!simState.engineOn) {
        showToast('Telemetry warning: Engine must be active to shift gearing.');
        return;
    }

    const gearsOrder = ['N', '1', '2', '3', '4', '5', '6', '7'];
    let idx = gearsOrder.indexOf(simState.gear);
    
    if (idx === -1) return; // if 'P' active but engine is on, N is default

    let targetIdx = idx + direction;
    if (targetIdx >= 0 && targetIdx < gearsOrder.length) {
        simState.gear = gearsOrder[targetIdx];
        
        // Log shifting mechanics
        logToTerminal(`[GEARBOX] Shifted transmission to Gear ${simState.gear}.`);
        
        // Brief RPM shift dip visual effect
        if (simState.gear !== 'N') {
            simState.rpm = Math.max(800, simState.rpm - 1500);
        }
        
        updateSimUI();
    }
}

// Core physics engine loop
function startSimTickLoop() {
    simInterval = setInterval(() => {
        // Adjust throttle load value based on pedal states
        if (simState.pedalGasDepressed) {
            simState.throttle = Math.min(100, simState.throttle + 10);
        } else {
            simState.throttle = Math.max(0, simState.throttle - 15);
        }

        // Sim variables calculation
        if (simState.gear === 'N') {
            // Revving in neutral
            if (simState.throttle > 0) {
                simState.rpm = Math.min(7800, simState.rpm + (simState.throttle * 4.5));
                
                // Add redline stutter
                if (simState.rpm >= 7600) {
                    simState.rpm = 7100 + Math.random() * 400;
                    logToTerminal('[HUD] LIMITER ACTIVE: High engine load redline.');
                }
            } else {
                simState.rpm = Math.max(800, simState.rpm - 250);
            }
            simState.speed = 0;
        } else {
            // In gear driving mechanics
            const gear = parseInt(simState.gear);
            // Gearing properties
            const maxGearSpeed = gear * 35; // Gear 1 max speed = 35, Gear 7 max = 245
            
            if (simState.pedalGasDepressed) {
                // Accelerate
                simState.speed = Math.min(maxGearSpeed, simState.speed + (simState.throttle * 0.05 / gear));
                // Proportional RPM matching speed inside gear ratio
                simState.rpm = 800 + (simState.speed / maxGearSpeed) * 6500;
                
                if (simState.rpm >= 7200 && gear < 7) {
                    logToTerminal(`[TELEMETRY] Gearbox redline: Shift UP suggested (Current: Gear ${gear}).`);
                }
            } else {
                // De-accelerate (engine friction drag)
                simState.speed = Math.max(0, simState.speed - 0.7);
                simState.rpm = Math.max(800, 800 + (simState.speed / maxGearSpeed) * 6500);
            }

            // Apply active brake pedal slowdown
            if (simState.pedalBrakeDepressed) {
                simState.speed = Math.max(0, simState.speed - 3.5);
                simState.rpm = Math.max(800, 800 + (simState.speed / maxGearSpeed) * 6500);
            }
        }

        // Engine heat telemetry updates
        simState.temp = 90 + Math.floor((simState.rpm / 8000) * 12);

        // Update synth sound values
        if (engineOsc && audioCtx) {
            const freqVal = 30 + (simState.rpm / 8000) * 150;
            // Shift engine sound low-pass filter to model load growl
            const filterVal = 100 + (simState.throttle / 100) * 1500 + (simState.rpm / 8000) * 800;
            
            engineOsc.frequency.setValueAtTime(freqVal, audioCtx.currentTime);
            engineFilter.frequency.setValueAtTime(filterVal, audioCtx.currentTime);
        }

        updateSimUI();
    }, 60);
}

function stopSimTickLoop() {
    if (simInterval) {
        clearInterval(simInterval);
        simInterval = null;
    }
}

// Sync Simulator HUD displays
function updateSimUI() {
    simSpeed.textContent = Math.floor(simState.speed);
    simRpm.textContent = Math.floor(simState.rpm);
    simGear.textContent = simState.gear;
    simTemp.textContent = `${simState.temp}°C`;
    simThrottle.textContent = `${simState.throttle}%`;

    // Radial gauge paths (Dash offsets: stroke-dasharray is 251)
    const maxSpeedVal = 250;
    const speedOffset = 251 - (simState.speed / maxSpeedVal) * 251;
    speedGaugeFill.setAttribute('stroke-dashoffset', Math.max(0, Math.min(251, speedOffset)));

    const maxRpmVal = 8000;
    const rpmOffset = 251 - (simState.rpm / maxRpmVal) * 251;
    rpmGaugeFill.setAttribute('stroke-dashoffset', Math.max(0, Math.min(251, rpmOffset)));
}

function logToTerminal(message) {
    const logLine = document.createElement('div');
    logLine.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    simLogs.appendChild(logLine);
    
    // Auto-scroll terminal body to bottom logs
    simLogs.scrollTop = simLogs.scrollHeight;

    // Cap terminal history
    if (simLogs.children.length > 25) {
        simLogs.removeChild(simLogs.firstChild);
    }
}

// -----------------------------------------------------------------
// Booking List (Cart System) Management
// -----------------------------------------------------------------
function openDrawer() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
}

// Close cart drawer
function closeDrawer() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
}

window.addBooking = function(carId) {
    const carObj = FLEET.find(c => c.id === carId);
    if (carObj) {
        activeBookings.push(carObj);
        updateCartUI();
        showToast(`Added ${carObj.title} to your active bookings.`);
    }
};

window.removeBooking = function(index) {
    activeBookings.splice(index, 1);
    updateCartUI();
};

function updateCartUI() {
    cartCount.textContent = activeBookings.length;
    drawerCartCount.textContent = activeBookings.length;

    if (activeBookings.length === 0) {
        cartItemsList.innerHTML = `
            <div class="cart-empty-state" style="text-align: center; padding: 4rem 1rem;">
                <i class="fa-solid fa-key" style="font-size: 2.5rem; color: var(--text-dim); margin-bottom: 1rem;"></i>
                <p style="color: var(--text-muted);">No active bookings on record.</p>
            </div>
        `;
        cartSubtotal.textContent = '$0.00';
        cartTotal.textContent = '$0.00';
        discountRow.hidden = true;
        return;
    }

    cartItemsList.innerHTML = activeBookings.map((item, idx) => `
        <div class="cart-item">
            <div class="cart-item-icon">
                <i class="${item.icon || 'fa-solid fa-car'}"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price} / Day</div>
            </div>
            <button class="remove-cart-item" onclick="removeBooking(${idx})" aria-label="Remove item">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>
    `).join('');

    const subtotal = activeBookings.reduce((sum, item) => sum + item.price, 0);
    const discountVal = (subtotal * appliedDiscount) / 100;
    const finalAmount = subtotal - discountVal;

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    
    if (appliedDiscount > 0) {
        discountRow.hidden = false;
        cartDiscount.textContent = `-$${discountVal.toFixed(2)}`;
    } else {
        discountRow.hidden = true;
    }

    cartTotal.textContent = `$${finalAmount.toFixed(2)}`;
}

// -----------------------------------------------------------------
// Specs Details Popup Modal View
// -----------------------------------------------------------------
window.openCarModal = function(carId) {
    const car = FLEET.find(c => c.id === carId);
    if (!car) return;

    modalContent.innerHTML = `
        <div class="modal-product-layout" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 2.5rem; padding: 1.5rem 0;">
            <div>
                <img src="${car.image}" alt="${car.title}" style="width: 100%; height: auto; border-radius: var(--radius-md); box-shadow: var(--shadow-main); border: 1px solid var(--border-color); object-fit: cover; max-height: 300px;">
                <div class="modal-gallery-badge" style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <span class="badge badge-accent"><i class="fa-solid fa-location-dot"></i> Hub: ${car.location}</span>
                    <span class="badge badge-accent"><i class="fa-solid fa-flag-checkered"></i> Rating: ${car.rating} / 5.0</span>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <h2 class="modal-title" style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800;">${car.title}</h2>
                <p class="modal-description" style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6;">${car.description}</p>

                <div class="modal-specs" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; background: rgba(255,255,255,0.02); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                    <div style="display: flex; flex-direction: column;">
                        <span style="font-size: 0.7rem; color: var(--text-dim); text-transform: uppercase;">Drivetrain</span>
                        <span style="font-weight: 700; font-size: 0.9rem;">${car.drivetrain}</span>
                    </div>
                    <div style="display: flex; flex-direction: column;">
                        <span style="font-size: 0.7rem; color: var(--text-dim); text-transform: uppercase;">Acceleration</span>
                        <span style="font-weight: 700; font-size: 0.9rem;">0 - 60 mph in ${car.accel}</span>
                    </div>
                    <div style="display: flex; flex-direction: column;">
                        <span style="font-size: 0.7rem; color: var(--text-dim); text-transform: uppercase;">Max V-Max</span>
                        <span style="font-weight: 700; font-size: 0.9rem;">${car.speed} MPH</span>
                    </div>
                    <div style="display: flex; flex-direction: column;">
                        <span style="font-size: 0.7rem; color: var(--text-dim); text-transform: uppercase;">Hangar Hub</span>
                        <span style="font-weight: 700; font-size: 0.9rem;">${car.location} Bay</span>
                    </div>
                </div>

                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                    ${car.techStack.map(stat => `<span class="tech-tag">${stat}</span>`).join('')}
                </div>

                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 1.5rem; border-top: 1px solid var(--border-color);">
                    <div class="price-box">
                        <span class="price-current" style="font-size: 1.8rem;">$${car.price}</span>
                        <span class="price-unit">/ Daily booking</span>
                    </div>
                    <button class="btn btn-primary btn-glow" onclick="addBooking('${car.id}'); closeCarModal();">
                        <i class="fa-solid fa-key"></i> Book Fleet Slot
                    </button>
                </div>
            </div>
        </div>
    `;

    productModal.classList.add('active');
    productModalOverlay.classList.add('active');
};

function closeCarModal() {
    productModal.classList.remove('active');
    productModalOverlay.classList.remove('active');
}

// -----------------------------------------------------------------
// Toast Status Notifications Engine
// -----------------------------------------------------------------
function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    
    container.appendChild(toast);

    // Slide and fade-in triggers via styles.css mappings
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 350);
    }, 4000);
}

// Static Accordions initialization
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(el => el.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Phone app locks mock interactivity
function initMobileAppMockup() {
    const lockBtn = document.querySelector('.phone-btn-row button:first-child');
    const statusText = document.querySelector('.phone-telemetry .telemetry-row:last-child span');
    
    if (lockBtn && statusText) {
        lockBtn.addEventListener('click', () => {
            const isLocked = lockBtn.innerHTML.includes('Unlock');
            if (isLocked) {
                lockBtn.innerHTML = '<i class="fa-solid fa-lock"></i> Lock Door';
                statusText.textContent = 'VEHICLE ACTIVE: DOOR UNLOCKED';
                statusText.style.color = 'var(--neon-green)';
                showToast('Keyless system: Transmitted Bluetooth UNLOCK sequence.');
            } else {
                lockBtn.innerHTML = '<i class="fa-solid fa-unlock"></i> Unlock Door';
                statusText.textContent = 'VEHICLE LOCKED: TELEMETRY ONLY';
                statusText.style.color = 'var(--text-dim)';
                showToast('Keyless system: Transmitted Bluetooth LOCK sequence.');
            }
        });
    }

    const coolBtn = document.querySelector('.phone-btn-row button:last-child');
    if (coolBtn) {
        coolBtn.addEventListener('click', () => {
            coolBtn.classList.toggle('active');
            if (coolBtn.classList.contains('active')) {
                showToast('Climate Teleport: Pre-cooling cabin to 20°C.');
            } else {
                showToast('Climate Teleport: Pre-cooling disabled.');
            }
        });
    }
}
