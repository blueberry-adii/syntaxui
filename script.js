const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];

function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', setCanvasSize);
setCanvasSize();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    const density = window.innerWidth < 768 ? 15000 : 10000;
    const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / density), 150);
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    connectParticles();
    requestAnimationFrame(animateParticles);
}

function connectParticles() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let dx = particlesArray[a].x - particlesArray[b].x;
            let dy = particlesArray[a].y - particlesArray[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 120) {
                opacityValue = 1 - (distance / 120);
                ctx.strokeStyle = `rgba(236, 72, 153, ${opacityValue * 0.3})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

initParticles();
animateParticles();

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initParticles, 200);
});

/* ========================================================== */
/* NEW COMPONENT (Easy): GLOWING CURSOR EFFECT                */
/* ========================================================== */
const glowCursor = document.getElementById('glow-cursor');
document.addEventListener('mousemove', (e) => {
    // Position the glow at the center of the cursor
    glowCursor.style.left = e.clientX + 'px';
    glowCursor.style.top = e.clientY + 'px';
});
// Add specific hover effect over cards/buttons
const hoverElements = document.querySelectorAll('a, button, .feature-card, .timeline-step, .interactive-tilt');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => glowCursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => glowCursor.classList.remove('hovering'));
});


/* ========================================================== */
/* NEW COMPONENT (Medium): INTERACTIVE TILT EFFECT            */
/* ========================================================== */
const tiltElements = document.querySelectorAll('.interactive-tilt');
tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        // Calculate cursor position relative to element center (-1 to 1)
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        
        // Intensity of the tilt (max degrees)
        const intensity = 5; 
        
        // Apply 3D transform. Invert Y for natural feel.
        el.style.transform = `perspective(1000px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) translateZ(10px)`;
    });
    
    el.addEventListener('mouseleave', () => {
        // Reset element state smoothly
        el.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)`;
    });
    
    el.addEventListener('mouseenter', () => {
        el.style.transition = `transform 0.1s linear`; // Snappy response while hovering
    });
});


/* ========================================================== */
/* NEW COMPONENT (Easy): VISUAL TIMELINE NAVIGATION           */
/* ========================================================== */
const timelineSteps = document.querySelectorAll('.timeline-step');
const destinationCards = document.querySelectorAll('.planet-card');

timelineSteps.forEach(step => {
    step.addEventListener('click', () => {
        // Remove active class from all
        timelineSteps.forEach(s => s.classList.remove('active'));
        // Add active to clicked
        step.classList.add('active');
        
        // Highlight corresponding card
        const targetId = step.getAttribute('data-target');
        destinationCards.forEach(card => {
            if(card.getAttribute('data-planet') === targetId) {
                card.style.transform = 'scale(1.05) translateY(-10px)';
                card.style.borderColor = 'rgba(236, 72, 153, 0.5)';
                card.style.boxShadow = '0 0 30px rgba(236, 72, 153, 0.2)';
                
                // Scroll card into view
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                setTimeout(() => {
                    // Reset styling after focus
                    card.style.transform = '';
                    card.style.borderColor = '';
                    card.style.boxShadow = '';
                }, 2000);
            }
        });
    });
});

/* ========================================================== */
/* 3D MODAL SYSTEM LOGIC                                      */
/* ========================================================== */
const destinationData = {
    moon: {
        title: "Lunar Base",
        subtitle: "Sea of Tranquility, The Moon",
        type: "Lunar Retreat",
        desc: "Stay in our flagship modular habitat located on the prime real-estate of the Sea of Tranquility. Experience authentic 1/6th Earth gravity, daily lunar rover excursions to Apollo landing sites, and the breathtaking Earthrise from your private viewing dome.",
        price: "$45,000",
        costs: { base: "$30,000", tax: "$10,000", o2: "$5,000", total: "$45,000" },
        amenities: [
            "<span>🌌</span> Earthrise Viewing Dome",
            "<span>🧬</span> Zero-G Therapy Bed",
            "<span>📡</span> High-Speed Comm Array",
            "<span>🧑‍🍳</span> Gourmet Nutrient Synthesizer",
            "<span>💤</span> Acoustic Sleep Pods",
            "<span>☕</span> Real Lunar-Grown Coffee"
        ],
        planetClass: "moon",
        gradientBg: "radial-gradient(circle at 30% 30%, #e2e8f0, #94a3b8, #334155)",
        images: [
            "url('assets/lunar_base_exterior.png')",
            "url('assets/lunar_base_interior.png')",
            "linear-gradient(45deg, #1e1b4b, #4338ca)"
        ]
    },
    mars: {
        title: "Mars Olympus",
        subtitle: "Olympus Mons Basecamp, Mars",
        type: "Martian Expedition",
        desc: "Embark on the ultimate adventure. Stay at the base of the solar system's largest volcano. Our subterranean Luxury Pods protect you from solar radiation while offering thermal spa treatments sourced from deep-crust geothermal vents.",
        price: "$250,000",
        costs: { base: "$150,000", tax: "$50,000", o2: "$50,000", total: "$250,000" },
        amenities: [
            "<span>🌋</span> Volcano Rover Tours",
            "<span>🌡️</span> Geothermal Spas",
            "<span>📡</span> Deep Space Network Access",
            "<span>🧑‍🍳</span> Subterranean Hydroponic Dining",
            "<span>🧬</span> Radiation Scrubbers",
            "<span>🏋️</span> 0.38G Resistance Gym"
        ],
        planetClass: "mars",
        gradientBg: "radial-gradient(circle at 30% 30%, #ec4899, #9d174d, #4c0519)",
        images: [
            "url('assets/mars_base_exterior.png')",
            "url('assets/mars_base_interior.png')",
            "linear-gradient(45deg, #4c0519, #ec4899)"
        ]
    },
    station: {
        title: "Orbital Reef",
        subtitle: "Low Earth Orbit (LEO)",
        type: "Space Hotel",
        desc: "The premiere destination for zero-gravity recreation. Orbit the earth every 90 minutes while enjoying 360-degree panoramic views of our home planet. Perfect for short weekend getaways and experiencing the overview effect.",
        price: "$12,000",
        costs: { base: "$8,000", tax: "$3,000", o2: "$1,000", total: "$12,000" },
        amenities: [
            "<span>🌍</span> 360° Earth Observation Deck",
            "<span>🤸</span> Zero-G Sports Arena",
            "<span>📡</span> Direct Earth-Link Wi-Fi",
            "<span>🧑‍🍳</span> Michelin Star Synthetic Chef",
            "<span>💤</span> Wall-Mounted Sleep Station",
            "<span>📸</span> Spacewalk Photography Session"
        ],
        planetClass: "station",
        gradientBg: "radial-gradient(circle at 30% 30%, #38bdf8, #0284c7, #0f172a)",
        images: [
            "url('assets/space_station_exterior.png')",
            "linear-gradient(135deg, #0f172a, #334155)", 
            "linear-gradient(45deg, #0284c7, #38bdf8)"
        ]
    },
    titan: {
        title: "Titan Outpost",
        subtitle: "Saturn System",
        type: "Deep Space Frontier",
        desc: "A destination for true pioneers. Sail the liquid methane lakes of Titan in our heavily armored expedition cruisers. Witness the rings of Saturn through the thick, hazy atmosphere of this mysterious moon.",
        price: "$890,000",
        costs: { base: "$600,000", tax: "$190,000", o2: "$100,000", total: "$890,000" },
        amenities: [
            "<span>🚢</span> Methane Submarine Access",
            "<span>🪐</span> Saturn Observation Scope",
            "<span>📡</span> Quantum Relay Comm",
            "<span>🧑‍🍳</span> Cryo-Preserved Earth Cuisine",
            "<span>🧬</span> Extreme Weather Gear",
            "<span>☕</span> Thermal Core Lounge"
        ],
        planetClass: "titan",
        gradientBg: "radial-gradient(circle at 30% 30%, #fcd34d, #b45309, #451a03)",
        images: [
            "url('assets/titan_outpost_exterior.png')",
            "linear-gradient(135deg, #451a03, #b45309)",
            "linear-gradient(45deg, #b45309, #fcd34d)"
        ]
    }
};

const fullpageView = document.getElementById('fullpage-view');
const closeBtn = document.querySelector('.fp-close-btn');

// Intersection Observer for Scroll Animations within Fullpage View
const fpObserverOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const fpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fpObserver.unobserve(entry.target);
        }
    });
}, fpObserverOptions);

// Populate and open fullpage view
destinationCards.forEach(card => {
    card.addEventListener('click', () => {
        const type = card.getAttribute('data-planet');
        const data = destinationData[type];
        
        // Update DOM elements
        document.getElementById('fp-type').textContent = data.type;
        const titleEl = document.getElementById('fp-title');
        titleEl.textContent = data.title;
        titleEl.setAttribute('data-text', data.title);
        document.getElementById('fp-subtitle').textContent = data.subtitle;
        document.getElementById('fp-desc-text').textContent = data.desc;
        document.getElementById('fp-price').textContent = data.price;
        
        // Costs
        document.getElementById('fp-cost-base').textContent = data.costs.base;
        document.getElementById('fp-cost-tax').textContent = data.costs.tax;
        document.getElementById('fp-cost-o2').textContent = data.costs.o2;
        document.getElementById('fp-cost-total').textContent = data.costs.total;
        
        // Background Hero
        const fpHeroBg = document.getElementById('fp-hero-bg');
        if (data.images && data.images[0].includes('url')) {
             fpHeroBg.style.backgroundImage = data.images[0];
        } else {
             fpHeroBg.style.background = data.gradientBg; // Fallback
        }
        
        // Amenities list
        const amenitiesUl = document.getElementById('fp-amenities');
        amenitiesUl.innerHTML = ''; // clear
        data.amenities.forEach(am => {
            const li = document.createElement('li');
            li.innerHTML = am;
            amenitiesUl.appendChild(li);
        });
        
        // Images Gallery
        const galleryContainer = document.getElementById('fp-gallery');
        galleryContainer.innerHTML = '';
        if (data.images) {
            // First image is hero, use rest for gallery, or just display all
            data.images.forEach(imgSource => {
                 const imgDiv = document.createElement('div');
                 imgDiv.className = 'fp-gallery-img';
                 imgDiv.style.background = imgSource;
                 if(imgSource.includes('url')){
                     imgDiv.style.backgroundSize = 'cover';
                     imgDiv.style.backgroundPosition = 'center';
                 }
                 galleryContainer.appendChild(imgDiv);
            });
        }
        
        // Also auto-select it in the booking form just in case
        document.getElementById('destination').value = type;

        // Reset scroll animations
        document.querySelectorAll('.scroll-anim').forEach(el => {
            el.classList.remove('visible');
            fpObserver.observe(el);
        });

        // Calculate card position for expansion animation
        const rect = card.getBoundingClientRect();
        const viewportWidth = document.documentElement.clientWidth;
        const viewportHeight = window.innerHeight;
        
        fullpageView.style.setProperty('--clip-top', rect.top + 'px');
        fullpageView.style.setProperty('--clip-right', (viewportWidth - rect.right) + 'px');
        fullpageView.style.setProperty('--clip-bottom', (viewportHeight - rect.bottom) + 'px');
        fullpageView.style.setProperty('--clip-left', rect.left + 'px');
        
        // Force reflow for CSS transition to trigger
        void fullpageView.offsetWidth;

        // Show Fullpage
        document.body.classList.add('fp-active');
        fullpageView.classList.add('active');
        
        // Scroll to top of the fullpage view
        fullpageView.scrollTo(0,0);
    });
});

// Select Destination CTA inside Fullpage
document.querySelector('.fp-pricing-card .select-destination-btn').addEventListener('click', () => {
    fullpageView.classList.remove('active');
    document.body.classList.remove('fp-active');
    // Scroll to booking section smoothly on the main page
    setTimeout(() => {
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    }, 300);
});

// Close Fullpage
const closeAction = () => {
    fullpageView.classList.remove('active');
    document.body.classList.remove('fp-active');
};
closeBtn.addEventListener('click', closeAction);


// (Rotating image showcase removed in favor of fullpage expanded grid view)


// --- Countdown Timer Logic ---
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 14);
launchDate.setHours(14, 30, 0); 

function updateCountdown() {
    const now = new Date().getTime();
    const distance = launchDate - now;

    if (distance < 0) return;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();


// --- Booking Form & Launch Animation Sequence (Kept from before) ---
const bookingForm = document.getElementById('booking-form');
const bookingUI = document.getElementById('booking-ui');
const successUI = document.getElementById('success-ui');
const resetBtn = document.getElementById('reset-btn');
const launchOverlay = document.getElementById('launch-overlay');
const rocket = document.getElementById('rocket');
const launchText = document.getElementById('launch-text');
const starsBg = document.querySelector('.stars-bg');

bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    document.body.classList.add('launching');
    
    const submitBtn = document.getElementById('launch-btn');
    submitBtn.innerText = "IGNITION...";
    submitBtn.style.background = "#ff5722";
    
    setTimeout(() => {
        launchOverlay.classList.remove('hidden');
        rocket.classList.add('rocket-liftoff');
        launchText.classList.add('text-flash');
        starsBg.classList.add('stars-warp');
        
        setTimeout(() => document.body.classList.remove('launching'), 1500);

        setTimeout(() => {
            launchOverlay.classList.add('hidden');
            rocket.classList.remove('rocket-liftoff');
            launchText.classList.remove('text-flash');
            starsBg.classList.remove('stars-warp');
            bookingUI.classList.add('hidden');
            successUI.classList.remove('hidden');
            submitBtn.innerText = "Initiate Launch Sequence 🚀";
            submitBtn.style.background = ""; 
        }, 3600); 
    }, 1000); 
});

resetBtn.addEventListener('click', () => {
    bookingForm.reset();
    successUI.classList.add('hidden');
    bookingUI.classList.remove('hidden');
});

// --- Fade in on scroll ---
const observeElements = document.querySelectorAll('.feature-card, .booking-card, .section-title');
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                // Only transform elements that do not already have complex interactive generic transform logic
                if(!entry.target.classList.contains('interactive-tilt')) {
                    entry.target.style.transform = 'translateY(0)';
                } else {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
                }
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

observeElements.forEach(el => {
    el.style.opacity = '0';
    if(!el.classList.contains('interactive-tilt')) {
        el.style.transform = 'translateY(40px)';
    } else {
        el.style.transform = 'perspective(1000px) rotateX(15deg) translateY(20px)';
    }
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
    observer.observe(el);
});
