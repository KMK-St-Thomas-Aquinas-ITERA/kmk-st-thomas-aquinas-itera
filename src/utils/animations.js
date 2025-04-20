export const createParticles = (el) => {
  if (window.innerWidth < 768) return;

  const particleCount = 15;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    const size = Math.random() * 3 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particle.style.opacity = Math.random() * 0.3 + 0.1;

    particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;

    fragment.appendChild(particle);
  }

  el.appendChild(fragment);
};

export const initialAnimations = () => {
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
