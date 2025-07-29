import css from "styled-jsx/css";

export default css.global`
  /* Page Layout */
  body {
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      sans-serif;
  }

  /* Section Container */
  .section-container {
    opacity: 0;
    transform: translateY(30px);
    animation: fadeInUp 0.8s ease forwards;
  }

  .section-container:nth-child(1) {
    animation-delay: 0.1s;
  }

  .section-container:nth-child(2) {
    animation-delay: 0.3s;
  }

  .section-container:nth-child(3) {
    animation-delay: 0.5s;
  }

  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Color Utilities */
  .text-primary {
    color: #7b3f00;
  }
  .border-primary {
    border-color: #7b3f00;
  }
  .bg-primary {
    background-color: #7b3f00;
  }
  .from-primary {
    --tw-gradient-from: #7b3f00;
    --tw-gradient-stops: var(--tw-gradient-from),
      var(--tw-gradient-to, rgba(123, 63, 0, 0));
  }

  .text-secondary {
    color: #e98a15;
  }
  .border-secondary {
    border-color: #e98a15;
  }
  .bg-secondary {
    background-color: #e98a15;
  }
  .to-secondary {
    --tw-gradient-to: #e98a15;
  }

  .text-tertiary {
    color: #a44200;
  }
  .border-tertiary {
    border-color: #a44200;
  }
  .bg-tertiary {
    background-color: #a44200;
  }

  /* Enhanced Section Styles */
  .section-content {
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .section-content:hover {
    transform: translateY(-2px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }

  .section-decoration {
    border-radius: 2px;
    box-shadow: 0 0 15px rgba(123, 63, 0, 0.3);
  }

  /* Vision & Mission Layout */
  .vision-row,
  .mission-row {
    position: relative;
  }

  .vision-row {
    margin-bottom: 3rem;
  }

  .mission-row {
    margin-top: 3rem;
  }

  .vision-pillar,
  .mission-item {
    transition: all 0.3s ease;
    transform: translateY(0);
  }

  .vision-pillar:hover,
  .mission-item:hover {
    transform: translateY(-3px);
  }

  .mission-item .mission-number {
    transition: all 0.3s ease;
  }

  .mission-item:hover .mission-number {
    transform: scale(1.05);
  }

  /* History Section Enhancements */
  .timeline-highlights {
    border: 1px solid rgba(123, 63, 0, 0.1);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }

  .timeline-highlights::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(123, 63, 0, 0.1),
      transparent
    );
    transition: left 0.5s ease;
  }

  .timeline-highlights:hover::before {
    left: 100%;
  }

  .timeline-highlights:hover {
    border-color: rgba(233, 138, 21, 0.2);
    transform: translateX(5px);
  }

  /* Content Image Enhancements */
  .content-image {
    position: relative;
    overflow: hidden;
  }

  .content-image::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      45deg,
      rgba(123, 63, 0, 0.1),
      rgba(233, 138, 21, 0.1)
    );
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .content-image:hover::after {
    opacity: 1;
  }

  /* Typography Enhancements */
  .prose-section {
    position: relative;
    padding-left: 1rem;
    border-left: 2px solid rgba(123, 63, 0, 0.1);
    transition: border-color 0.3s ease;
  }

  .prose-section:hover {
    border-left-color: rgba(233, 138, 21, 0.4);
  }

  /* Card Hover Effects */
  .hover-lift {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .hover-lift:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    .section-content {
      padding: 1.25rem;
      margin-left: 0.75rem;
    }

    .section-decoration {
      width: 0.5rem;
    }

    .timeline-highlights {
      padding: 1rem;
    }

    .vision-row,
    .mission-row {
      margin-bottom: 2rem;
    }

    .mission-row {
      margin-top: 2rem;
    }

    .prose-section {
      padding-left: 0.75rem;
      margin-bottom: 1rem;
    }

    /* Mission cards stack vertically on mobile */
    .mission-item {
      margin-bottom: 1rem;
    }
  }

  @media (max-width: 640px) {
    .vision-row,
    .mission-row {
      margin-bottom: 1.5rem;
    }

    .mission-item {
      padding: 0.75rem;
    }

    .mission-number {
      width: 3rem !important;
      height: 3rem !important;
    }

    /* Ensure single column on very small screens */
    .mission-item .flex {
      flex-direction: column;
      text-align: center;
    }

    .mission-item .mission-number {
      margin-right: 0 !important;
      margin-bottom: 0.75rem;
    }
  }

  /* Smooth scroll behavior */
  html {
    scroll-behavior: smooth;
  }

  /* Organization section styles (keeping existing) */
  .org-card {
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: hidden;
    transition: transform 0.2s;
  }

  .org-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }

  .connecting-line {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .org-period {
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .org-period-active {
    opacity: 1;
  }

  .period-btn {
    transition: all 0.3s ease;
  }

  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Loading animations */
  .animate-child {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }

  /* Accessibility improvements */
  .focus\\:ring-2:focus {
    outline: 2px solid #7b3f00;
    outline-offset: 2px;
  }

  /* Print styles */
  @media print {
    .section-decoration,
    .hover-lift,
    .timeline-highlights::before {
      display: none;
    }

    .section-content {
      box-shadow: none;
      border: 1px solid #ccc;
    }
  }
`;
