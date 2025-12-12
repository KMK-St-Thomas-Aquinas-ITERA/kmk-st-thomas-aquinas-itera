export const createParticles = (el) => {
  if (window.innerWidth < 768) return;

  const particleCount = 20;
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
  // Animate hero elements
  setTimeout(() => {
    const heroElements = document.querySelectorAll(
      ".hero-section h1, .hero-section p"
    );
    heroElements.forEach((element, index) => {
      setTimeout(() => {
        element.style.opacity = 1;
        element.style.transform = "translateY(0)";
      }, index * 200);
    });
  }, 100);

  // Animate section containers with stagger effect
  setTimeout(() => {
    const sections = document.querySelectorAll(".section-container");
    sections.forEach((section, index) => {
      setTimeout(() => {
        section.style.opacity = 1;
        section.style.transform = "translateY(0)";
      }, index * 300);
    });
  }, 500);

  // Animate individual section elements
  setTimeout(() => {
    const sectionTitles = document.querySelectorAll(".section-title");
    sectionTitles.forEach((title, index) => {
      setTimeout(() => {
        title.style.opacity = 1;
        title.style.transform = "translateY(0)";
      }, index * 150);
    });

    const sectionContents = document.querySelectorAll(".section-content");
    sectionContents.forEach((content, index) => {
      setTimeout(() => {
        content.style.opacity = 1;
        content.style.transform = "translateY(0)";
      }, index * 150 + 200);
    });
  }, 1000);

  // Animate vision pillars
  setTimeout(() => {
    const visionPillars = document.querySelectorAll(".vision-pillar");
    visionPillars.forEach((pillar, index) => {
      setTimeout(() => {
        pillar.style.opacity = 1;
        pillar.style.transform = "translateY(0)";
      }, index * 100);
    });
  }, 1500);

  // Animate mission cards
  setTimeout(() => {
    const missionCards = document.querySelectorAll(".mission-card");
    missionCards.forEach((card, index) => {
      setTimeout(() => {
        card.style.opacity = 1;
        card.style.transform = "translateY(0)";
      }, index * 150);
    });
  }, 2000);

  // Create particles in hero section
  const heroSection = document.querySelector(".hero-section");
  if (heroSection) {
    createParticles(heroSection);
  }
};

// Scroll-triggered animations
export const setupScrollAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";

        // Animate child elements with delay
        const childElements = entry.target.querySelectorAll(".animate-child");
        childElements.forEach((child, index) => {
          setTimeout(() => {
            child.style.opacity = 1;
            child.style.transform = "translateY(0)";
          }, index * 100);
        });
      }
    });
  }, observerOptions);

  // Observe all sections
  const sections = document.querySelectorAll(".section-container");
  sections.forEach((section) => observer.observe(section));

  return observer;
};

// Smooth scroll to section
export const scrollToSection = (sectionId) => {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

// Enhanced hover effects
export const enhanceHoverEffects = () => {
  // Add subtle hover animations to cards
  const cards = document.querySelectorAll(
    ".mission-card, .vision-pillar, .org-card"
  );
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });
  });
};
