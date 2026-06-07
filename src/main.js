import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const html = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const themeLabel = document.querySelector('.theme-label');
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

function applyTheme(theme) {
  html.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
  themeToggle.setAttribute('aria-pressed', theme === 'dark');
  document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#282A36' : '#FFFDF8');
}

applyTheme(initialTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
});

const navToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');

function closeMobileMenu() {
  navLinks.classList.remove('active');
  navToggle.setAttribute('aria-expanded', false);
  navToggle.setAttribute('aria-label', 'Open navigation menu');
  navToggle.classList.remove('open');
  mobileMenuBackdrop.classList.remove('active');
  document.body.classList.remove('menu-open');
}

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  navToggle.setAttribute('aria-expanded', isOpen);
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  navToggle.classList.toggle('open', isOpen);
  mobileMenuBackdrop.classList.toggle('active', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
});

mobileMenuBackdrop.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    closeMobileMenu();
  });
});

const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const navLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (entry.isIntersecting) {
        navItems.forEach((item) => item.classList.toggle('active', item === navLink));
      }
    });
  },
  { rootMargin: '-20% 0px -55% 0px', threshold: 0.15 }
);

sections.forEach((section) => sectionObserver.observe(section));

const navbar = document.querySelector('.navbar');
const updateNavbarStyle = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 24);
};

window.addEventListener('scroll', updateNavbarStyle);
window.addEventListener('load', updateNavbarStyle);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('active')) {
    closeMobileMenu();
  }
});

const isTouch = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 1 || /Mobi|Android/i.test(navigator.userAgent);
if (isTouch) {
  document.body.classList.add('touch-device');
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const typePhrases = ['Frontend engineer', 'Linux-focused builder', 'Product UI designer'];
const homeType = document.querySelector('.home-type');
let typeIndex = 0;
let charIndex = 0;
let typingInterval;

function startTyping() {
  const currentText = typePhrases[typeIndex];
  typingInterval = setInterval(() => {
    homeType.textContent = currentText.slice(0, charIndex + 1);
    charIndex += 1;
    if (charIndex === currentText.length) {
      clearInterval(typingInterval);
      setTimeout(() => eraseTyping(), 1600);
    }
  }, 80);
}

function eraseTyping() {
  typingInterval = setInterval(() => {
    homeType.textContent = homeType.textContent.slice(0, -1);
    if (homeType.textContent.length === 0) {
      clearInterval(typingInterval);
      typeIndex = (typeIndex + 1) % typePhrases.length;
      charIndex = 0;
      setTimeout(startTyping, 500);
    }
  }, 40);
}

if (!reduceMotion) {
  startTyping();
} else {
  homeType.textContent = typePhrases[0];
}

const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let followerX = mouseX;
let followerY = mouseY;

if (!isTouch) {
  window.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    cursor.style.opacity = '1';
  });

  function animateCursor() {
    followerX += (mouseX - followerX) * 0.16;
    followerY += (mouseY - followerY) * 0.16;
    follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  const hoverTargets = document.querySelectorAll('a, button, .home-btn, .portfolio-btn, .contact-btn, .nav-link');
  hoverTargets.forEach((target) => {
    target.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    target.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });
}

if (!reduceMotion) {
  gsap.from('.navbar', { opacity: 0, y: -24, duration: 1.1, ease: 'power3.out' });
  gsap.from('.brand', { opacity: 0, y: -16, duration: 1, delay: 0.15, ease: 'power3.out' });
  gsap.from('.nav-link', { opacity: 0, y: -16, duration: 0.9, delay: 0.25, stagger: 0.08, ease: 'power3.out' });
  gsap.from('.home-title', { opacity: 0, y: 40, duration: 1.2, ease: 'power3.out' });
  gsap.from('.home-type', { opacity: 0, y: 40, duration: 1.2, delay: 0.2, ease: 'power3.out' });
  gsap.from('.home-subtitle', { opacity: 0, y: 40, duration: 1.2, delay: 0.3, ease: 'power3.out' });
  gsap.from('.home-actions', { opacity: 0, y: 40, duration: 1.2, delay: 0.4, ease: 'power3.out' });
  gsap.from('.home-socials a', { opacity: 0, y: 40, duration: 1.1, delay: 0.5, stagger: 0.08, ease: 'power3.out' });
  gsap.from('.hero-card', { opacity: 0, scale: 0.96, duration: 1.3, delay: 0.35, ease: 'power3.out' });

  gsap.utils.toArray('.section-title').forEach((title, index) => {
    gsap.from(title, { opacity: 0, y: 32, duration: 1, delay: 0.2 + index * 0.08, ease: 'power3.out' });
  });

  gsap.utils.toArray('.certificate-item, .skill-card, .portfolio-item, .contact-form').forEach((element) => {
    gsap.from(element, {
      opacity: 0,
      y: 28,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 90%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  gsap.to('.hero-card img', {
    y: 12,
    repeat: -1,
    yoyo: true,
    duration: 12,
    ease: 'sine.inOut',
  });
} else {
  gsap.set('.hero-card img', { y: 0 });
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.elements['name'].value.trim();
    const email = contactForm.elements['email'].value.trim();
    const message = contactForm.elements['message'].value.trim();
    if (!name || !email || !message) return;
    const fullMessage = `Halo, saya ${name} (${email}) ingin menghubungi Anda.%0A%0A${encodeURIComponent(message)}`;
    const waLink = `https://wa.me/6283895775553?text=${fullMessage}`;
    window.open(waLink, '_blank');
  });
}

async function createAurora() {
  const THREE = await import('three');
  const canvas = document.getElementById('hero-bg');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 0, 10);

  const auroraGroup = new THREE.Group();
  const makeGlow = (color, scale, x, y, z) => {
    const geometry = new THREE.SphereGeometry(1.2, 32, 32);
    const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(scale, scale * 0.6, scale * 0.8);
    mesh.position.set(x, y, z);
    return mesh;
  };

  auroraGroup.add(makeGlow(0x8be9fd, 4.2, -1.6, 0.7, -3.5));
  auroraGroup.add(makeGlow(0xff79c6, 3.1, 1.6, 0.9, -4.1));
  auroraGroup.add(makeGlow(0xbd93f9, 3.6, 0.4, -0.8, -3.2));
  scene.add(auroraGroup);

  const particleCount = window.innerWidth > 900 ? 210 : 100;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMaterial = new THREE.PointsMaterial({
    color: 0x8be9fd,
    size: window.innerWidth > 900 ? 2.2 : 1.3,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  particles.rotation.x = Math.PI * 0.08;
  scene.add(particles);

  const clock = new THREE.Clock();

  function resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    particleMaterial.size = width > 900 ? 2.2 : 1.3;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width > 900 ? 2 : 1.3));
  }

  function animate() {
    const elapsed = clock.getElapsedTime();
    auroraGroup.rotation.y = elapsed * 0.03;
    auroraGroup.position.x = Math.sin(elapsed * 0.2) * 0.35;
    auroraGroup.position.y = Math.sin(elapsed * 0.17) * 0.18;

    const array = particleGeometry.attributes.position.array;
    for (let i = 0; i < particleCount; i += 1) {
      const index = i * 3 + 1;
      array[index] += 0.004 + ((i % 10) * 0.0001);
      if (array[index] > 6) {
        array[index] = -6;
      }
    }
    particleGeometry.attributes.position.needsUpdate = true;
    particles.rotation.y = elapsed * 0.02;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();
}

createAurora();
