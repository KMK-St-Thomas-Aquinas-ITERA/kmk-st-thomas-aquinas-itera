import anime from 'animejs/lib/anime.es.js';

// Fungsi untuk membuat efek particles di background
export const createParticles = (el) => {
  const particleCount = 40; // Increased for more density
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    
    // More random positioning
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    // More varied sizes for dynamic effect
    const size = Math.random() * 6 + 1; // 1px to 7px
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Varied opacity for depth effect
    particle.style.opacity = Math.random() * 0.4 + 0.1; // 0.1 to 0.5
    
    // Varied animation durations and delays for natural movement
    particle.style.animationDuration = `${Math.random() * 15 + 10}s`; // 10s to 25s
    particle.style.animationDelay = `${Math.random() * 8}s`; // 0s to 8s
    
    el.appendChild(particle);
  }
};

// Animasi untuk tab content saat pertama kali muncul
export const initialAnimations = () => {
  // Animasi untuk tab content saat pertama kali muncul
  anime({
    targets: ".tab-content-active",
    translateY: [30, 0],
    opacity: [0, 1],
    duration: 800,
    easing: "easeOutExpo",
  });

  // Animasi untuk section title
  anime({
    targets: ".section-title",
    translateY: [50, 0],
    opacity: [0, 1],
    duration: 1200,
    delay: (el, i) => 300 * i,
    easing: "easeOutExpo",
  });

  // Animasi untuk section content
  anime({
    targets: ".section-content",
    translateY: [30, 0],
    opacity: [0, 1],
    duration: 1000,
    delay: (el, i) => 400 * i + 300,
    easing: "easeOutExpo",
  });
};

// Animasi saat mengganti tab
export const tabChangeAnimation = () => {
  anime({
    targets: ".tab-content-active",
    translateY: [20, 0],
    opacity: [0, 1],
    duration: 500,
    easing: "easeOutQuad",
  });
};

// Animasi saat mengganti periode kepengurusan
export const periodChangeAnimation = () => {
  anime({
    targets: ".org-period-active",
    opacity: [0, 1],
    duration: 500,
    easing: "easeOutQuad",
  });
};