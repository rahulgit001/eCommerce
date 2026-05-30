/* Premium interactive card behavior for Root Chakra Soap */

const heroPanel = document.getElementById('heroPanel');
const productVisual = document.getElementById('productVisual');
const productImage = document.getElementById('productImage');
const priceCounter = document.getElementById('priceCounter');
const particleField = document.getElementById('particleField');
const revealTargets = document.querySelectorAll('.reveal-card');
const ctaButtons = document.querySelectorAll('.cta-button');

const state = {
  mouseX: 0,
  mouseY: 0,
  centerX: window.innerWidth / 2,
  centerY: window.innerHeight / 2,
};

const targetPrice = 149;
let counterStarted = false;

const setParticleField = () => {
  const count = 30;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    const size = 3 + Math.random() * 5;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${8 + Math.random() * 8}s`;
    particle.style.animationDelay = `${Math.random() * 4}s`;
    particle.style.opacity = `${0.12 + Math.random() * 0.16}`;
    fragment.appendChild(particle);
  }

  particleField.appendChild(fragment);
};

const updateParallax = (event) => {
  const rect = heroPanel.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const tiltX = ((y / rect.height) - 0.5) * 18;
  const tiltY = ((x / rect.width) - 0.5) * -18;

  productImage.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(12px)`;
  productVisual.style.transform = `translate3d(${tiltY * 0.4}px, ${tiltX * -0.4}px, 0) rotate3d(1, 0, 0, ${tiltX * 0.06}deg)`;
  productVisual.style.backgroundPosition = `${50 + tiltY * 0.8}% ${50 + tiltX * 0.8}%`;
};

const resetParallax = () => {
  productImage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(12px)';
  productVisual.style.transform = 'translate3d(0, 0, 0, 0) rotate3d(1, 0, 0, 0deg)';
};

const animatePrice = () => {
  const duration = 1400;
  const startTime = performance.now();

  const update = (time) => {
    const elapsed = time - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.round(progress * targetPrice);
    priceCounter.textContent = `₹${value}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      priceCounter.textContent = `₹${targetPrice}`;
    }
  };

  requestAnimationFrame(update);
};

const createRipple = (event) => {
  const button = event.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  const rect = button.getBoundingClientRect();

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - radius}px`;
  circle.style.top = `${event.clientY - rect.top - radius}px`;
  circle.classList.add('ripple');

  const ripple = button.getElementsByClassName('ripple')[0];
  if (ripple) ripple.remove();
  button.appendChild(circle);
};

const revealOnScroll = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
      if (!counterStarted) {
        animatePrice();
        counterStarted = true;
      }
    }
  });
};

const initScrollReveal = () => {
  const options = { threshold: 0.2 };
  const observer = new IntersectionObserver(revealOnScroll, options);
  revealTargets.forEach((target) => observer.observe(target));
};

const handleButtonHover = (event) => {
  const button = event.currentTarget;
  button.style.transform = 'translateY(-4px) scale(1.01)';
};

const handleButtonLeave = (event) => {
  event.currentTarget.style.transform = 'translateY(0) scale(1)';
};

window.addEventListener('DOMContentLoaded', () => {
  setParticleField();
  initScrollReveal();

  ctaButtons.forEach((button) => {
    button.addEventListener('click', createRipple);
    button.addEventListener('mouseenter', handleButtonHover);
    button.addEventListener('mouseleave', handleButtonLeave);
  });

  productVisual.addEventListener('mousemove', updateParallax);
  productVisual.addEventListener('mouseleave', resetParallax);

  window.addEventListener('mousemove', (event) => {
    const subtleShiftX = (event.clientX / window.innerWidth - 0.5) * 20;
    const subtleShiftY = (event.clientY / window.innerHeight - 0.5) * 18;
    heroPanel.style.backgroundPosition = `${50 + subtleShiftX}% ${50 + subtleShiftY}%`;
  });

  window.requestAnimationFrame(() => {
    const preloader = document.querySelector('.preloader');
    preloader.setAttribute('hidden', 'true');
  });
});

window.addEventListener('resize', () => {
  state.centerX = window.innerWidth / 2;
  state.centerY = window.innerHeight / 2;
});
