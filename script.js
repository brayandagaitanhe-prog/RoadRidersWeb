

// ========================================
// CONFIGURACIÓN GLOBAL
// ========================================
const CONFIG = {
    whatsappNumber: '573503451439',
    instagramHandle: '20_road_riders_25',
    tiktokHandle: 'roadriders.bogota',
    address: 'Diagonal 44 sur #26 – 06 Local 4, Bogotá'
};

// ========================================
// PARTÍCULAS DE FONDO
// ========================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = window.innerWidth < 768 ? 30 : 60;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
        particlesContainer.appendChild(particle);
    }
}

// ========================================
// HEADER SCROLL
// ========================================
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ========================================
// MENÚ HAMBURGUESA
// ========================================
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Cerrar menú al hacer click en un link
    document.querySelectorAll('.nav-item a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ========================================
// SCROLL SUAVE
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// ANIMACIONES AL HACER SCROLL
// ========================================
function animateOnScroll() {
    const elements = document.querySelectorAll('.catalog-item, .product-card, .contact-card, .info-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// ========================================
// FILTROS DE PRODUCTOS
// ========================================
function initProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');
    
    if (!filterButtons.length || !products.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Actualizar botones activos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            // Filtrar productos
            products.forEach(product => {
                const category = product.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    product.style.display = 'block';
                    setTimeout(() => {
                        product.style.opacity = '1';
                        product.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    product.style.opacity = '0';
                    product.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        product.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ========================================
// WHATSAPP CONTACT FUNCTION
// ========================================
function contactWhatsApp(productName) {
    const message = `Hola! Me interesa el producto: ${productName}`;
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Hacer la función global
window.contactWhatsApp = contactWhatsApp;

// ========================================
// MODELO 3D DE MOTO CON THREE.JS
// ========================================
let scene, camera, renderer, motorcycle, controls;
let currentColor = 0xDAA520;

function init3DMotorcycle() {
    const container = document.getElementById('moto3DViewer');
    const loadingElement = document.getElementById('loading3D');
    
    if (!container) return;
    
    // Crear escena
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a1a);
    
    // Configurar cámara
    camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(0, 2, 5);
    
    // Crear renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);
    
    // Controles de órbita
    if (typeof THREE.OrbitControls !== 'undefined') {
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.minDistance = 2;
        controls.maxDistance = 10;
        controls.maxPolarAngle = Math.PI / 2;
    }
    
    // Iluminación
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    const spotLight1 = new THREE.SpotLight(0xDAA520, 0.5);
    spotLight1.position.set(-5, 5, 0);
    scene.add(spotLight1);
    
    const spotLight2 = new THREE.SpotLight(0xFFD700, 0.5);
    spotLight2.position.set(5, 5, 0);
    scene.add(spotLight2);
    
    // Crear moto estilizada (placeholder hasta que se cargue un modelo real)
    createStylizedMotorcycle();
    
    // Intentar cargar modelo GLB/GLTF real
    loadMotorcycleModel(loadingElement);
    
    // Suelo con reflexión
    const groundGeometry = new THREE.CircleGeometry(10, 32);
    const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x0a0a0a,
        metalness: 0.9,
        roughness: 0.1
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.5;
    ground.receiveShadow = true;
    scene.add(ground);
    
    // Grid helper
    const gridHelper = new THREE.GridHelper(10, 10, 0xDAA520, 0x333333);
    gridHelper.position.y = -0.49;
    scene.add(gridHelper);
    
    // Manejar resize
    window.addEventListener('resize', onWindowResize);
    
    // Iniciar animación
    animate3D();
    
    // Ocultar loading después de 2 segundos
    setTimeout(() => {
        if (loadingElement) {
            loadingElement.style.opacity = '0';
            setTimeout(() => {
                loadingElement.style.display = 'none';
            }, 500);
        }
    }, 2000);
}

function createStylizedMotorcycle() {
    const motorcycleGroup = new THREE.Group();
    
    // Ruedas
    const wheelGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.15, 32);
    const wheelMaterial = new THREE.MeshStandardMaterial({
        color: 0x333333,
        metalness: 0.8,
        roughness: 0.2
    });
    
    const frontWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    frontWheel.rotation.z = Math.PI / 2;
    frontWheel.position.set(1, 0, 0);
    frontWheel.castShadow = true;
    motorcycleGroup.add(frontWheel);
    
    const backWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    backWheel.rotation.z = Math.PI / 2;
    backWheel.position.set(-1, 0, 0);
    backWheel.castShadow = true;
    motorcycleGroup.add(backWheel);
    
    // Chasis principal
    const bodyGeometry = new THREE.BoxGeometry(1.5, 0.4, 0.5);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: currentColor,
        metalness: 0.9,
        roughness: 0.1,
        emissive: currentColor,
        emissiveIntensity: 0.2
    });
    
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.set(0, 0.3, 0);
    body.castShadow = true;
    motorcycleGroup.add(body);
    
    // Tanque
    const tankGeometry = new THREE.SphereGeometry(0.4, 32, 16);
    tankGeometry.scale(1.2, 0.8, 0.8);
    const tank = new THREE.Mesh(tankGeometry, bodyMaterial);
    tank.position.set(0.2, 0.7, 0);
    tank.castShadow = true;
    motorcycleGroup.add(tank);
    
    // Asiento
    const seatGeometry = new THREE.BoxGeometry(0.8, 0.2, 0.5);
    const seatMaterial = new THREE.MeshStandardMaterial({
        color: 0x222222,
        metalness: 0.3,
        roughness: 0.8
    });
    const seat = new THREE.Mesh(seatGeometry, seatMaterial);
    seat.position.set(-0.4, 0.8, 0);
    seat.castShadow = true;
    motorcycleGroup.add(seat);
    
    // Manillar
    const handlebarGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.8, 8);
    const handlebarMaterial = new THREE.MeshStandardMaterial({
        color: 0x666666,
        metalness: 0.9,
        roughness: 0.1
    });
    const handlebar = new THREE.Mesh(handlebarGeometry, handlebarMaterial);
    handlebar.rotation.z = Math.PI / 2;
    handlebar.position.set(0.8, 0.9, 0);
    motorcycleGroup.add(handlebar);
    
    // Faros
    const headlightGeometry = new THREE.SphereGeometry(0.1, 16, 16);
    const headlightMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffaa,
        emissive: 0xffffaa,
        emissiveIntensity: 0.8
    });
    const headlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
    headlight.position.set(1.2, 0.5, 0);
    motorcycleGroup.add(headlight);
    
    // Luz del faro
    const headlightSpot = new THREE.SpotLight(0xffffaa, 1);
    headlightSpot.position.set(1.2, 0.5, 0);
    headlightSpot.target.position.set(3, 0, 0);
    headlightSpot.angle = Math.PI / 6;
    motorcycleGroup.add(headlightSpot);
    motorcycleGroup.add(headlightSpot.target);
    
    motorcycleGroup.position.y = 0;
    motorcycleGroup.rotation.y = Math.PI / 4;
    
    motorcycle = motorcycleGroup;
    scene.add(motorcycle);
}

function loadMotorcycleModel(loadingElement) {
    // Intentar cargar modelo GLB/GLTF
    // Nota: Necesitarás un archivo de modelo 3D real
    // Puedes obtener modelos gratuitos de:
    // - Sketchfab (https://sketchfab.com/)
    // - Free3D (https://free3d.com/)
    // - TurboSquid (versión gratuita)
    
    if (typeof THREE.GLTFLoader !== 'undefined') {
        const loader = new THREE.GLTFLoader();
        
        // Ejemplo de carga (necesitas el archivo real)
        // loader.load(
        //     'models/motorcycle.glb',
        //     (gltf) => {
        //         if (motorcycle) {
        //             scene.remove(motorcycle);
        //         }
        //         motorcycle = gltf.scene;
        //         motorcycle.scale.set(1, 1, 1);
        //         motorcycle.position.y = 0;
        //         scene.add(motorcycle);
        //         
        //         if (loadingElement) {
        //             loadingElement.style.display = 'none';
        //         }
        //     },
        //     (progress) => {
        //         console.log('Loading:', (progress.loaded / progress.total * 100) + '%');
        //     },
        //     (error) => {
        //         console.error('Error loading model:', error);
        //     }
        // );
    }
}

function animate3D() {
    requestAnimationFrame(animate3D);
    
    if (controls) {
        controls.update();
    }
    
    // Rotación suave automática
    if (motorcycle && !controls?.enabled) {
        motorcycle.rotation.y += 0.005;
    }
    
    renderer.render(scene, camera);
}

function onWindowResize() {
    const container = document.getElementById('moto3DViewer');
    if (!container) return;
    
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

function changeMotorcycleColor(color) {
    currentColor = color;
    
    if (motorcycle) {
        motorcycle.traverse((child) => {
            if (child.isMesh && child.material) {
                // Solo cambiar color de las partes metálicas principales
                if (child.material.metalness > 0.5) {
                    child.material.color.setHex(color);
                    child.material.emissive.setHex(color);
                    child.material.emissiveIntensity = 0.2;
                }
            }
        });
    }
    
    // Efecto visual de cambio
    showNotification('Color aplicado exitosamente! 🎨', 'success');
}

// ========================================
// CONTROLES DEL 3D
// ========================================
function init3DControls() {
    const colorOptions = document.querySelectorAll('.color-option');
    const resetButton = document.getElementById('resetView');
    
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            const color = option.getAttribute('data-color');
            changeMotorcycleColor(parseInt(color.replace('#', '0x')));
            
            // Efecto visual en el botón
            colorOptions.forEach(opt => opt.style.transform = 'scale(1)');
            option.style.transform = 'scale(1.1)';
        });
    });
    
    if (resetButton) {
        resetButton.addEventListener('click', () => {
            if (camera) {
                camera.position.set(0, 2, 5);
            }
            if (controls) {
                controls.reset();
            }
            if (motorcycle) {
                motorcycle.rotation.set(0, Math.PI / 4, 0);
            }
            showNotification('Vista restablecida! 🔄', 'success');
        });
    }
}

// ========================================
// SISTEMA DE NOTIFICACIONES
// ========================================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: -400px;
        background: ${type === 'success' ? 'rgba(218, 165, 32, 0.95)' : 'rgba(255, 68, 68, 0.95)'};
        color: ${type === 'success' ? '#000' : '#fff'};
        padding: 1rem 2rem;
        border-radius: 30px;
        z-index: 10000;
        transition: all 0.3s ease;
        font-weight: bold;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    // Mostrar
    setTimeout(() => {
        notification.style.right = '20px';
    }, 100);
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.style.right = '-400px';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ========================================
// EFECTOS HOVER EN CARDS
// ========================================
function initCardEffects() {
    const cards = document.querySelectorAll('.catalog-item, .product-card, .contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ========================================
// LAZY LOADING DE IMÁGENES
// ========================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// CONTADOR ANIMADO
// ========================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + '+';
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 30);
    });
}

// ========================================
// EFECTO PARALLAX
// ========================================
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-background');
        
        parallaxElements.forEach(el => {
            el.style.transform = `translateY(${scrolled * 0.5}px)`;
        });
    });
}

// ========================================
// DETECCIÓN DE SECCIÓN ACTIVA
// ========================================
function initActiveSectionDetection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-item a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ========================================
// TOOLTIPS
// ========================================
function initTooltips() {
    const elements = document.querySelectorAll('[data-tooltip]');
    
    elements.forEach(el => {
        el.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.dataset.tooltip;
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(218, 165, 32, 0.95);
                color: #000;
                padding: 0.5rem 1rem;
                border-radius: 8px;
                font-size: 0.9rem;
                pointer-events: none;
                z-index: 10000;
                white-space: nowrap;
            `;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            this._tooltip = tooltip;
        });
        
        el.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                document.body.removeChild(this._tooltip);
                this._tooltip = null;
            }
        });
    });
}

// ========================================
// PERFORMANCE MONITOR
// ========================================
function logPerformance() {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Página cargada en: ${pageLoadTime}ms`);
    }
}

// ========================================
// INICIALIZACIÓN PRINCIPAL
// ========================================
function initRoadRiders() {
    console.log('🏍️ ROADRIDERS V2 - Iniciando sistema premium...');
    
    // Efectos visuales
    createParticles();
    handleHeaderScroll();
    initHamburgerMenu();
    initSmoothScroll();
    animateOnScroll();
    initCardEffects();
    initParallax();
    
    // Funcionalidades
    initProductFilters();
    initActiveSectionDetection();
    initLazyLoading();
    initTooltips();
    
    // 3D
    init3DMotorcycle();
    init3DControls();
    
    // Animaciones especiales
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounters();
            }
        });
    });
    
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // Performance
    logPerformance();
    
    // Mostrar notificación de bienvenida
    setTimeout(() => {
        showNotification('¡Bienvenido a ROADRIDERS! 🏍️✨', 'success');
    }, 1500);
    
    console.log('✅ ROADRIDERS V2 - Sistema iniciado correctamente');
}

// ========================================
// EVENT LISTENERS
// ========================================
// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRoadRiders);
} else {
    initRoadRiders();
}

// Manejar resize de ventana
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        console.log('📱 Reajustando para nuevo tamaño de pantalla');
        onWindowResize();
    }, 250);
});

// Detectar cuando la página está a punto de cerrarse
window.addEventListener('beforeunload', () => {
    console.log('👋 ¡Gracias por visitar ROADRIDERS!');
});

// ========================================
// UTILIDADES GLOBALES
// ========================================
window.RoadRiders = {
    showNotification,
    contactWhatsApp,
    changeMotorcycleColor,
    CONFIG
};

console.log('🏍️ ROADRIDERS V2 JavaScript cargado - ¡Listo para acelerar!');