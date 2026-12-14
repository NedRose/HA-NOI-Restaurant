/* ========================================
   HA NOI RESTAURANT — Interactive Engine
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ========================================
    // WOW EFFECTS (Spotlight, Magnetic, Text Reveal)
    // ========================================

    // 1. Spotlight Mouse Tracking
    document.addEventListener('mousemove', (e) => {
        document.body.classList.add('mouse-moving');
        document.documentElement.style.setProperty('--cursor-x', e.clientX + 'px');
        document.documentElement.style.setProperty('--cursor-y', e.clientY + 'px');
    });

    // 2. Magnetic Buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.classList.add('magnetic-btn');
        const wrap = document.createElement('div');
        wrap.className = 'magnetic-wrap';
        btn.parentNode.insertBefore(wrap, btn);
        wrap.appendChild(btn);

        wrap.addEventListener('mousemove', (e) => {
            const rect = wrap.getBoundingClientRect();
            const x = (e.clientX - rect.left) - (rect.width / 2);
            const y = (e.clientY - rect.top) - (rect.height / 2);
            // Stronger pull towards mouse
            btn.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
        });

        wrap.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    // 3. Text Split Reveal
    const titleLines = document.querySelectorAll('.title-line');
    let charIndex = 0;
    titleLines.forEach(line => {
        const text = line.textContent;
        line.textContent = '';
        // handle spaces properly
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.transitionDelay = `${charIndex * 0.04}s`;
            line.appendChild(span);
            charIndex++;
        }
    });

    // ========================================
    // CUSTOM CURSOR
    // ========================================
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursor-follower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX - 4 + 'px';
        cursor.style.top = mouseY - 4 + 'px';
    });

    function animateCursor() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        cursorFollower.style.left = followerX - 18 + 'px';
        cursorFollower.style.top = followerY - 18 + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects for cursor
    const hoverElements = document.querySelectorAll('a, button, .menu-item, .special-card, .gallery-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorFollower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorFollower.classList.remove('hover');
        });
    });

    // ========================================
    // PRELOADER
    // ========================================
    const preloader = document.getElementById('preloader');
    const heroTitle = document.querySelector('.hero-title');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            // Trigger text reveal shortly after preloader hides
            setTimeout(() => {
                if(heroTitle) heroTitle.classList.add('revealed');
            }, 300);
        }, 2200);
    });
    // Fallback
    setTimeout(() => {
        preloader.classList.add('hidden');
        if(heroTitle) heroTitle.classList.add('revealed');
    }, 4000);

    // ========================================
    // NAVBAR SCROLL
    // ========================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Navbar background
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active section highlighting
        sections.forEach(section => {
            const top = section.offsetTop - 200;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // ========================================
    // HAMBURGER MENU
    // ========================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ========================================
    // HERO PARTICLES
    // ========================================
    const particlesContainer = document.getElementById('heroParticles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = 60 + Math.random() * 40 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = 4 + Math.random() * 4 + 's';
        particle.style.width = 1 + Math.random() * 3 + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }

    // ========================================
    // COUNTER ANIMATION
    // ========================================
    const counters = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        
        const heroSection = document.getElementById('home');
        const rect = heroSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            countersAnimated = true;
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                let current = 0;
                const increment = target / 40;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 50);
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    // Trigger on load too
    setTimeout(animateCounters, 2500);

    // ========================================
    // SCROLL REVEAL ANIMATIONS
    // ========================================
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ========================================
    // MENU TABS FILTERING
    // ========================================
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuItems = document.querySelectorAll('.menu-item');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.getAttribute('data-category');

            menuItems.forEach((item, index) => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.classList.remove('hidden');
                    item.style.animationDelay = (index * 0.05) + 's';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ========================================
    // CART SYSTEM
    // ========================================
    let cart = [];
    const cartBtn = document.getElementById('cartBtn');
    const cartCount = document.getElementById('cartCount');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');

    // Open/close cart
    cartBtn.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    function openCart() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Add to cart from specials
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart(
                btn.dataset.name,
                parseFloat(btn.dataset.price),
                btn.dataset.img
            );
        });
    });

    // Add to cart from menu
    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart(
                btn.dataset.name,
                parseFloat(btn.dataset.price),
                btn.dataset.img
            );
        });
    });

    function addToCart(name, price, img) {
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.qty++;
        } else {
            cart.push({ name, price, img, qty: 1 });
        }

        updateCart();
        showToast(`${name} pridané do košíka!`);
    }

    function removeFromCart(name) {
        cart = cart.filter(item => item.name !== name);
        updateCart();
    }

    function updateQty(name, delta) {
        const item = cart.find(i => i.name === name);
        if (item) {
            item.qty += delta;
            if (item.qty <= 0) {
                removeFromCart(name);
                return;
            }
        }
        updateCart();
    }

    function updateCart() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        // Update count
        cartCount.textContent = totalItems;
        if (totalItems > 0) {
            cartCount.classList.add('show');
        } else {
            cartCount.classList.remove('show');
        }

        // Update cart items
        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartFooter.style.display = 'none';
            // Remove all cart-item divs
            cartItems.querySelectorAll('.cart-item').forEach(el => el.remove());
        } else {
            cartEmpty.style.display = 'none';
            cartFooter.style.display = 'block';
            
            // Rebuild items
            cartItems.querySelectorAll('.cart-item').forEach(el => el.remove());
            cart.forEach(item => {
                const div = document.createElement('div');
                div.className = 'cart-item';
                div.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${item.img}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span class="cart-item-price">${item.price.toFixed(2).replace('.', ',')} €</span>
                        <div class="cart-item-controls">
                            <button class="cart-qty-btn" data-name="${item.name}" data-delta="-1">−</button>
                            <span class="cart-item-qty">${item.qty}</span>
                            <button class="cart-qty-btn" data-name="${item.name}" data-delta="1">+</button>
                            <button class="cart-item-remove" data-name="${item.name}">✕ Odstrániť</button>
                        </div>
                    </div>
                `;
                cartItems.appendChild(div);
            });

            // Attach events
            cartItems.querySelectorAll('.cart-qty-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    updateQty(btn.dataset.name, parseInt(btn.dataset.delta));
                });
            });

            cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.addEventListener('click', () => {
                    removeFromCart(btn.dataset.name);
                });
            });
        }

        // Update total
        cartTotal.textContent = totalPrice.toFixed(2).replace('.', ',') + ' €';
    }

    function showToast(message) {
        toastText.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    // ========================================
    // SMOOTH SCROLL
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ========================================
    // PARALLAX EFFECT ON GALLERY
    // ========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    window.addEventListener('scroll', () => {
        galleryItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.03;
                const yPos = (rect.top - window.innerHeight / 2) * speed;
                item.querySelector('img').style.transform = `translateY(${yPos}px) scale(1.05)`;
            }
        });
    });

    // ========================================
    // KEYBOARD SHORTCUTS
    // ========================================
    document.addEventListener('keydown', (e) => {
        // ESC closes cart and mobile menu
        if (e.key === 'Escape') {
            closeCart();
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

    // ========================================
    // TILT EFFECT ON SPECIAL CARDS (desktop)
    // ========================================
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.special-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    // ========================================
    // INTERSECTION OBSERVER FOR LAZY ANIMATIONS
    // ========================================
    const menuGridObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.menu-item:not(.hidden)');
                items.forEach((item, idx) => {
                    item.style.animationDelay = (idx * 0.05) + 's';
                    item.style.animation = 'fadeInUp 0.4s ease forwards';
                });
                menuGridObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const menuGrid = document.getElementById('menuGrid');
    if (menuGrid) menuGridObserver.observe(menuGrid);

    // ========================================
    // FOOD ROULETTE WHEEL
    // ========================================
    const rouletteData = [
        { name: 'Pho Bo', emoji: '🍜', price: 11.90, desc: 'Tradičná vietnamská polievka s hovädzím mäsom, ryžovými rezancami a bylinkami.', img: 'https://images.bolt.eu/store/2024/2024-08-29/9945c0ff-282e-4664-ae0f-136c51d4f387.jpeg', color: '#1a1a1a' },
        { name: 'Sake Roll', emoji: '🍣', price: 15.90, desc: 'Losos, uhorka, avokádo a krabia tyčinka v sushi rolku.', img: 'https://images.bolt.eu/store/2024/2024-08-29/30a7ddb6-cf31-457a-974e-ecc1e67983e9.jpeg', color: '#111111' },
        { name: 'Chrumkavé kura', emoji: '🍗', price: 8.80, desc: 'Chrumkavé kuracie plátky s restovanou zeleninou a teriyaki.', img: 'https://images.bolt.eu/store/2024/2024-08-29/96e34755-3c32-4880-9885-c59b4c995735.jpeg', color: '#1a1a1a' },
        { name: 'Pad Thai', emoji: '🥢', price: 6.90, desc: 'Opekané ryžové rezance s vajcom, arašidmi a tamarínom.', img: 'https://images.bolt.eu/store/2024/2024-08-29/cbf419cc-abe4-4656-b43d-74df6ad595d7.jpeg', color: '#111111' },
        { name: 'Tuna Roll', emoji: '🐟', price: 16.90, desc: 'Tuniak, avokádo, uhorka, žltá reďkovka, syr, kaviár.', img: 'https://images.bolt.eu/store/2024/2024-08-29/4009d7a0-40e3-41a0-8d1f-f437752d785f.jpeg', color: '#1a1a1a' },
        { name: 'Kung Pao kura', emoji: '🌶️', price: 7.30, desc: 'Restované kuracie mäso s pikantnou kung pao omáčkou.', img: 'https://images.bolt.eu/store/2024/2024-08-29/8885fb2e-a807-477d-9478-6f1d54b70020.jpeg', color: '#111111' },
        { name: 'Poké Bowl', emoji: '🥗', price: 6.90, desc: 'Sushi ryža, edamame, avokádo, wakame, morská riasa.', img: 'https://images.bolt.eu/store/2024/2024-08-29/435534e0-5ef6-47aa-841c-fc2bed9f94aa.jpeg', color: '#1a1a1a' },
        { name: 'Canh Tom', emoji: '🦐', price: 13.90, desc: 'Tom Yum vývar s krevetami, tofu, kuracie mäso.', img: 'https://images.bolt.eu/store/2024/2024-09-01/f99ff339-ad9c-48a8-b1a2-49290fe6fe98.png', color: '#111111' },
    ];

    const wheel = document.getElementById('rouletteWheel');
    const segmentAngle = 360 / rouletteData.length;

    // Build conic gradient for wheel segments
    let conicStops = [];
    rouletteData.forEach((item, i) => {
        const start = i * segmentAngle;
        const end = (i + 1) * segmentAngle;
        conicStops.push(`${item.color} ${start}deg ${end}deg`);
    });
    wheel.style.background = `conic-gradient(from 0deg, ${conicStops.join(', ')})`;

    // Add labels on segments using absolute positioned divs
    rouletteData.forEach((item, i) => {
        const labelContainer = document.createElement('div');
        labelContainer.style.cssText = `
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            pointer-events: none;
        `;
        const angle = i * segmentAngle + segmentAngle / 2;
        const radians = (angle - 90) * (Math.PI / 180);
        const radius = 120;
        const x = 50 + (radius / 1.8) * Math.cos(radians);
        const y = 50 + (radius / 1.8) * Math.sin(radians);
        labelContainer.innerHTML = `
            <div style="
                position: absolute;
                left: ${x}%;
                top: ${y}%;
                transform: translate(-50%, -50%) rotate(${angle}deg);
                text-align: center;
                pointer-events: none;
            ">
                <span style="font-size: 20px; display: block;">${item.emoji}</span>
                <span style="font-size: 9px; font-weight: 700; color: rgba(255,255,255,0.9); text-shadow: 0 1px 3px rgba(0,0,0,0.5); white-space: nowrap;">${item.name}</span>
            </div>
        `;
        wheel.appendChild(labelContainer);
    });

    // Spin logic
    let isSpinning = false;
    let currentRotation = 0;

    const spinBtn = document.getElementById('rouletteSpin');
    spinBtn.addEventListener('click', spinWheel);
    wheel.addEventListener('click', spinWheel);

    function spinWheel() {
        if (isSpinning) return;
        isSpinning = true;

        const randomIndex = Math.floor(Math.random() * rouletteData.length);
        // Calculate target angle - pointer is at top (0°), so we need to align the segment center to top
        const targetSegmentCenter = randomIndex * segmentAngle + segmentAngle / 2;
        // We want the segment to land at the top (0°/360°), so rotate to: 360 - targetSegmentCenter
        const extraSpins = 5 * 360; // 5 full spins
        const targetRotation = currentRotation + extraSpins + (360 - targetSegmentCenter) - (currentRotation % 360);

        wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
        wheel.style.transform = `rotate(${targetRotation}deg)`;
        currentRotation = targetRotation;

        setTimeout(() => {
            isSpinning = false;
            showRouletteResult(rouletteData[randomIndex]);
        }, 4200);
    }

    function showRouletteResult(item) {
        document.getElementById('resultEmoji').textContent = item.emoji;
        document.getElementById('resultName').textContent = item.name;
        document.getElementById('resultDesc').textContent = item.desc;
        document.getElementById('resultPrice').textContent = item.price.toFixed(2).replace('.', ',') + ' €';
        document.getElementById('rouletteResult').classList.add('show');

        // Store current result for add-to-cart
        document.getElementById('resultAdd').onclick = () => {
            addToCart(item.name, item.price, item.img);
            document.getElementById('rouletteResult').classList.remove('show');
        };
    }

    document.getElementById('resultClose').addEventListener('click', () => {
        document.getElementById('rouletteResult').classList.remove('show');
    });

    document.getElementById('rouletteResult').addEventListener('click', (e) => {
        if (e.target === document.getElementById('rouletteResult')) {
            document.getElementById('rouletteResult').classList.remove('show');
        }
    });

    // ========================================
    // MOOD FOOD RECOMMENDER
    // ========================================
    const moodData = {
        cozy: { name: 'Pho Bo', desc: 'Teplá, hrejivá polievka so 12-hodinovým vývarom. Ako objatie pre dušu.', price: '11,90 €', priceNum: 11.90, tag: '🥰 Pohoda', img: 'https://images.bolt.eu/store/2024/2024-08-29/9945c0ff-282e-4664-ae0f-136c51d4f387.jpeg' },
        adventurous: { name: 'Canh Tom', desc: 'Tom Yum vývar s krevetami, tofu a exotickými bylinkami. Chuťové dobrodružstvo!', price: '13,90 €', priceNum: 13.90, tag: '🔥 Dobrodružstvo', img: 'https://images.bolt.eu/store/2024/2024-09-01/f99ff339-ad9c-48a8-b1a2-49290fe6fe98.png' },
        healthy: { name: 'Grilovaný lososový šalát', desc: 'Čerstvý losos, avokádo, rukola a zelenina. Zdravie na tanieri.', price: '11,90 €', priceNum: 11.90, tag: '🥗 Zdravá voľba', img: 'https://images.bolt.eu/store/2024/2024-09-01/b6868e92-3974-4276-8e1f-d742b496380e.jpeg' },
        fancy: { name: 'Tuna Roll', desc: 'Prémiový tuniak s avokádom, kaviárom a syrom. Luxus v každom kúsku.', price: '16,90 €', priceNum: 16.90, tag: '✨ Premium výber', img: 'https://images.bolt.eu/store/2024/2024-08-29/4009d7a0-40e3-41a0-8d1f-f437752d785f.jpeg' },
        hungry: { name: 'Chrumkavá kačica', desc: 'Veľká porcia chrumkavej kačice s restovanou zeleninou. Najedzte sa dosýta!', price: '10,20 €', priceNum: 10.20, tag: '😋 Poriadna porcia', img: 'https://images.bolt.eu/store/2024/2024-08-29/48e48d1e-ea94-48a5-81cd-a49335140917.jpeg' },
        quick: { name: 'Vyprážané závitky', desc: '4 chrumkavé jarné závitky so sladkou čili omáčkou. Rýchle a chutné!', price: '7,50 €', priceNum: 7.50, tag: '⚡ Rýchla voľba', img: 'https://images.bolt.eu/store/2024/2024-08-29/c7e8b5f7-8803-4861-93f7-82a9c465f480.jpeg' },
        spicy: { name: 'Kung Pao kura', desc: 'Pikantná kung pao omáčka s kuracinkou a zeleninou. Oheň na jazyku!', price: '7,30 €', priceNum: 7.30, tag: '🌶️ Pikantné', img: 'https://images.bolt.eu/store/2024/2024-08-29/8885fb2e-a807-477d-9478-6f1d54b70020.jpeg' },
        sweet: { name: 'Tempura Maki Set', desc: '16ks sushi set: losos, tuniak, krevety a krab v tempure. Niečo výnimočné.', price: '16,10 €', priceNum: 16.10, tag: '🍱 Špeciálny výber', img: 'https://images.bolt.eu/store/2024/2024-09-01/ad6fa81e-e27a-4319-a261-eb9f57785746.png' },
    };

    const moodCards = document.querySelectorAll('.mood-card');
    const moodResult = document.getElementById('moodResult');
    let currentMoodItem = null;

    moodCards.forEach(card => {
        card.addEventListener('click', () => {
            // Toggle active
            moodCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            const mood = card.dataset.mood;
            const item = moodData[mood];
            currentMoodItem = item;

            // Update recommendation
            document.getElementById('moodImg').src = item.img;
            document.getElementById('moodImg').alt = item.name;
            document.getElementById('moodRecTag').textContent = item.tag;
            document.getElementById('moodRecName').textContent = item.name;
            document.getElementById('moodRecDesc').textContent = item.desc;
            document.getElementById('moodRecPrice').textContent = item.price;

            // Show result
            moodResult.classList.add('show');
        });
    });

    document.getElementById('moodRecBtn').addEventListener('click', () => {
        if (currentMoodItem) {
            addToCart(currentMoodItem.name, currentMoodItem.priceNum, document.getElementById('moodImg').src);
        }
    });

    // ========================================
    // GALLERY LIGHTBOX
    // ========================================
    const galleryItemsPopup = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxOverlay = document.getElementById('lightboxOverlay');

    function openLightbox(imgSrc, titleText) {
        lightboxImg.src = imgSrc;
        lightboxTitle.textContent = titleText;
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('show');
        document.body.style.overflow = '';
        setTimeout(() => { lightboxImg.src = ''; }, 400); // clear after animation
    }

    galleryItemsPopup.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img').src;
            const title = item.querySelector('.gallery-overlay span').textContent;
            openLightbox(img, title);
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', closeLightbox);


    // ========================================
    // UPDATE KEYBOARD SHORTCUTS for new features
    // ========================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.getElementById('rouletteResult').classList.remove('show');
            closeLightbox();
        }
    });

});
