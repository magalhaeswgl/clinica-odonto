// ==================== CONFIGURAÇÕES GLOBAIS ====================
const CONFIG = {
    headerOffset: 90,
    scrollThreshold: 50,
    observerThreshold: 0.15,
    liquidCardEnabled: true,
    cursorEnabled: true
};

const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

// ==================== LISTA DE DEPOIMENTOS ====================
const testimonialsList = [
    { name: "Carlos Eduardo", detail: "Paciente há 2 anos", text: "Tratamento impecável, fiquei muito satisfeito com os implantes. A Dra. Jeane é extremamente cuidadosa. Recomendo de olhos fechados!", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Fernanda Lima", detail: "Procedimento estético", text: "Fiz clareamento e lentes, o resultado superou minhas expectativas. Clínica moderna e equipe maravilhosa. Nota 1000!", img: "https://randomuser.me/api/portraits/women/68.jpg" },
    { name: "Mariana Rocha", detail: "Mãe do Arthur", text: "Meu filho amou a consulta! Ambiente lúdico e profissionais atenciosos. Odontopediatria nota 10.", img: "https://randomuser.me/api/portraits/women/45.jpg" },
    { name: "Ricardo Alves", detail: "Implante dentário", text: "Procedimento rápido e indolor. Hoje posso sorrir sem vergonha. Gratidão à equipe da Dra. Jeane.", img: "https://randomuser.me/api/portraits/men/52.jpg" },
    { name: "Camila Souza", detail: "Lentes de contato", text: "Meu sorriso ficou perfeito! Atendimento impecável, recomendo a todos que buscam qualidade e estética.", img: "https://randomuser.me/api/portraits/women/33.jpg" },
    { name: "Thiago Mendes", detail: "Ortodontia", text: "Usei Invisalign e o resultado foi incrível. Acompanhamento detalhado e profissionais muito atenciosos.", img: "https://randomuser.me/api/portraits/men/41.jpg" },
    { name: "Patrícia Oliveira", detail: "Clareamento", text: "Meus dentes nunca estiveram tão brancos! Super recomendo o clareamento a laser. Nota 10!", img: "https://randomuser.me/api/portraits/women/56.jpg" },
    { name: "Lucas Andrade", detail: "Check-up regular", text: "Sempre fui bem atendido. Ambiente limpo, moderno e equipe muito simpática. A melhor clínica da região.", img: "https://randomuser.me/api/portraits/men/27.jpg" },
    { name: "Juliana Costa", detail: "Odontopediatria", text: "Minha filha adora ir ao dentista agora! Tratamento lúdico e muito profissional. Gratidão!", img: "https://randomuser.me/api/portraits/women/22.jpg" },
    { name: "Roberto Nogueira", detail: "Reabilitação oral", text: "Recuperei minha autoestima com os implantes. A Dra. Jeane é uma profissional fora de série.", img: "https://randomuser.me/api/portraits/men/72.jpg" }
];

function initTestimonials() {
    const track = document.getElementById('testimonialTrack');
    if (!track) return;

    function buildTestimonialCard(t) {
        return `
            <div class="testimonial-card">
                <i class="fas fa-quote-left" aria-hidden="true"></i>
                <div class="testimonial-text">${escapeHtml(t.text)}</div>
                <div class="client-info">
                    <img src="${t.img}" alt="${escapeHtml(t.name)}" loading="lazy">
                    <div>
                        <div class="client-name">${escapeHtml(t.name)}</div>
                        <div class="client-detail">${escapeHtml(t.detail)}</div>
                    </div>
                </div>
            </div>
        `;
    }

    let allCards = '';
    for (let i = 0; i < 2; i++) {
        testimonialsList.forEach(t => {
            allCards += buildTestimonialCard(t);
        });
    }
    track.innerHTML = allCards;
}

function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: CONFIG.observerThreshold });

    document.querySelectorAll('.reveal, .service-card, .about-text, .contact-info, .faq-area, .section-title').forEach(el => {
        observer.observe(el);
    });
}

function initHeaderScroll() {
    window.addEventListener('scroll', () => {
        const header = document.getElementById('mainHeader');
        if (window.scrollY > CONFIG.scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

function initCustomCursor() {
    if (isTouchDevice || !CONFIG.cursorEnabled) return;

    const cursorLiquid = document.getElementById('liquidCursor');
    if (!cursorLiquid) return;

    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let currentX = mouseX, currentY = mouseY;

    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        currentX += (mouseX - currentX) * 0.12;
        currentY += (mouseY - currentY) * 0.12;
        cursorLiquid.style.transform = `translate(${currentX - 17}px, ${currentY - 17}px)`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
}

function initLiquidCard(containerElement, imageUrl) {
    if (!CONFIG.liquidCardEnabled) return;

    const sceneContainer = containerElement.querySelector('.scene-liquid');
    if (!sceneContainer) return;

    try {
        const scene = new THREE.Scene();
        scene.background = null;
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
        camera.position.z = 5;
        const renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas'), antialias: true, alpha: true });
        renderer.setClearColor(0x000000, 0);
        sceneContainer.appendChild(renderer.domElement);

        const resize = () => {
            const rect = sceneContainer.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
                renderer.setSize(rect.width, rect.height);
                camera.aspect = rect.width / rect.height;
                camera.updateProjectionMatrix();
            }
        };
        resize();
        window.addEventListener('resize', resize);

        const loader = new THREE.TextureLoader();
        let mesh;
        let originalPositions = [];
        const mouse = { x: 0, y: 0, inside: false };

        const updateMouse = (e) => {
            const rect = renderer.domElement.getBoundingClientRect();
            if (rect.width === 0) return;
            mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            mouse.inside = (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom);

            const cursor = document.getElementById('liquidCursor');
            if (cursor && !isTouchDevice) {
                cursor.classList.toggle('active', mouse.inside);
            }
        };
        window.addEventListener('mousemove', updateMouse);

        loader.load(imageUrl, (texture) => {
            texture.minFilter = THREE.LinearFilter;
            const geometry = new THREE.PlaneGeometry(7, 4.5, 70, 50);
            const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
            mesh = new THREE.Mesh(geometry, material);
            scene.add(mesh);

            const posAttr = geometry.attributes.position;
            for (let i = 0; i < posAttr.count; i++) {
                originalPositions.push({
                    x: posAttr.getX(i),
                    y: posAttr.getY(i),
                    z: posAttr.getZ(i)
                });
            }

            function animateLiquid() {
                requestAnimationFrame(animateLiquid);
                if (!mesh) return;
                const positions = geometry.attributes.position;
                for (let i = 0; i < positions.count; i++) {
                    const orig = originalPositions[i];
                    let tx = positions.getX(i);
                    let ty = positions.getY(i);
                    let tz = positions.getZ(i);
                    const mx = mouse.x * 3.2;
                    const my = mouse.y * 2.2;
                    const dx = mx - orig.x;
                    const dy = my - orig.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    let targetX = orig.x, targetY = orig.y, targetZ = 0;
                    if (mouse.inside && dist < 3.8) {
                        let force = 1 - dist / 3.8;
                        force = Math.pow(force, 2.5);
                        const strength = force * 0.95;
                        targetX += dx * strength;
                        targetY += dy * strength;
                        targetZ = force * -1.2;
                    } else if (!mouse.inside && dist < 1.5) {
                        let force = 1 - dist / 1.5;
                        force = Math.pow(force, 2);
                        targetX -= dx * force * 3;
                        targetY -= dy * force * 3;
                    }
                    tx += (targetX - tx) * 0.1;
                    ty += (targetY - ty) * 0.1;
                    const newZ = tz + (targetZ - tz) * 0.1;
                    positions.setXYZ(i, tx, ty, newZ);
                }
                positions.needsUpdate = true;
                geometry.computeVertexNormals();
                renderer.render(scene, camera);
            }
            animateLiquid();
        });

        const resizeObserver = new ResizeObserver(() => resize());
        resizeObserver.observe(sceneContainer);
    } catch (error) {
        console.warn('Three.js initialization failed:', error);
    }
}

function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const expanded = navLinks.classList.toggle('show');
            menuToggle.setAttribute('aria-expanded', expanded);
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
                menuToggle.setAttribute('aria-expanded', false);
            });
        });
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === "#" || href === "") return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const elementPosition = target.offsetTop;
                window.scrollTo({
                    top: elementPosition - CONFIG.headerOffset,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initKnowMoreButton() {
    const btnConhecer = document.getElementById('btnConhecer');
    if (btnConhecer) {
        btnConhecer.addEventListener('click', () => {
            const target = document.getElementById('servicos');
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - CONFIG.headerOffset,
                    behavior: 'smooth'
                });
            }
        });
    }
}

function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems[0].classList.add('active');
    const firstButton = faqItems[0].querySelector('.faq-question');
    if (firstButton) firstButton.setAttribute('aria-expanded', 'true');

    faqItems.forEach(item => {
        const button = item.querySelector('.faq-question');
        
        button.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(i => {
                i.classList.remove('active');
                const btn = i.querySelector('.faq-question');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
            
            if (!isActive) {
                item.classList.add('active');
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.src;
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initTestimonials();
    initScrollReveal();
    initHeaderScroll();
    initCustomCursor();
    initMobileMenu();
    initSmoothScroll();
    initKnowMoreButton();
    initFaqAccordion();
    initLazyLoading();

    setTimeout(() => {
        const heroCard = document.getElementById('heroLiquidCard');
        const aboutCard = document.getElementById('aboutLiquidCard');
        
        if (heroCard && heroCard.dataset.image) {
            initLiquidCard(heroCard, heroCard.dataset.image);
        }
        if (aboutCard && aboutCard.dataset.image) {
            initLiquidCard(aboutCard, aboutCard.dataset.image);
        }
    }, 100);

    const allLiquidScenes = document.querySelectorAll('.scene-liquid, .scene-liquid canvas, .liquid-card-wrapper, .about-img');
    allLiquidScenes.forEach(el => {
        if (el) {
            el.style.boxShadow = 'none';
            el.style.border = 'none';
            el.style.outline = 'none';
        }
    });
});