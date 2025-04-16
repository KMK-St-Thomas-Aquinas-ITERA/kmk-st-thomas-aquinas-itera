export const createParticles = (el) => {
  // Only create particles on desktop screens to improve mobile performance
  if (window.innerWidth < 768) return;
  
  const particleCount = 15; // Reduced count for better performance
  const fragment = document.createDocumentFragment();
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    
    // Random positioning
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    // Smaller, more consistent sizes
    const size = Math.random() * 3 + 1; // 1px to 4px
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Less varied opacity
    particle.style.opacity = Math.random() * 0.3 + 0.1; // 0.1 to 0.4
    
    // Longer animation durations for less CPU usage
    particle.style.animationDuration = `${Math.random() * 10 + 15}s`; // 15s to 25s
    particle.style.animationDelay = `${Math.random() * 5}s`; // 0s to 5s
    
    fragment.appendChild(particle);
  }
  
  el.appendChild(fragment);
};

// Simplified animation for initial load
export const initialAnimations = () => {
  // Simple CSS transition instead of anime.js
  setTimeout(() => {
    const activeTab = document.querySelector(".tab-content-active");
    if (activeTab) {
      activeTab.style.opacity = 1;
      activeTab.style.transform = "translateY(0)";
    }

    const sectionTitles = document.querySelectorAll(".section-title");
    sectionTitles.forEach((title, index) => {
      setTimeout(() => {
        title.style.opacity = 1;
        title.style.transform = "translateY(0)";
      }, index * 100);
    });

    const sectionContents = document.querySelectorAll(".section-content");
    sectionContents.forEach((content, index) => {
      setTimeout(() => {
        content.style.opacity = 1;
        content.style.transform = "translateY(0)";
      }, index * 100 + 200);
    });
  }, 100);
};