import css from 'styled-jsx/css';

export default css.global`
  .hero-banner {
    position: relative;
    height: 40vh;
    min-height: 200px;
    overflow: hidden;
  }

  @media (min-width: 768px) {
    .hero-banner {
      height: 45vh;
      min-height: 220px;
    }
  }

  @media (min-width: 1024px) {
    .hero-banner {
      height: 50vh;
      min-height: 250px;
    }
  }

  .bg-pattern {
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23ffffff' fill-opacity='1' d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/svg%3E");
  }

  .particle {
    position: absolute;
    background-color: rgba(255, 255, 255, 0.7);
    border-radius: 50%;
    animation: float linear infinite;
    z-index: 5;
    will-change: transform;
  }

  @keyframes float {
    0% { transform: translateY(0) translateX(0); }
    100% { transform: translateY(-40px) translateX(0); }
  }

  .text-primary { color: #7b3f00; }
  .border-primary { border-color: #7b3f00; }
  .bg-primary { background-color: #7b3f00; }
  .from-primary {
    --tw-gradient-from: #7b3f00;
    --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(123, 63, 0, 0));
  }

  .text-secondary { color: #e98a15; }
  .border-secondary { border-color: #e98a15; }
  .bg-secondary { background-color: #e98a15; }
  .to-secondary { --tw-gradient-to: #e98a15; }

  .text-tertiary { color: #a44200; }
  .border-tertiary { border-color: #a44200; }
  .bg-tertiary { background-color: #a44200; }

  .container.mx-auto.px-4.py-8.md\\:py-12 {
    padding-top: 0 !important;
  }

  .tabs-container {
    position: relative;
    margin-top: -20px;
    background-color: white;
    border-radius: 8px 8px 0 0;
    box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.1);
    position: relative;
    z-index: 20;
  }

  .tabs-wrapper {
    display: flex;
    border-bottom: 2px solid rgba(123, 63, 0, 0.1);
  }

  .tab-btn {
    flex: 1;
    padding: 0.75rem 0.5rem;
    text-align: center;
    font-weight: 600;
    color: #7b3f00;
    position: relative;
    transition: all 0.3s;
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 0.9rem;
  }

  @media (min-width: 768px) {
    .tab-btn {
      padding: 1rem;
      font-size: 1rem;
    }
  }

  .tab-btn.active { color: #e98a15; }

  .tab-indicator {
    position: absolute;
    bottom: -2px;
    width: 33.33%;
    height: 2px;
    background-color: #e98a15;
    transition: left 0.3s ease;
  }

  .tab-content-section {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  .tab-content-active {
    opacity: 1;
    transform: translateY(0);
  }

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

  @media (max-width: 640px) {
    .organigram { padding: 1rem; }
    .connecting-lines-container { margin-bottom: 1rem; }
    .org-card { padding: 0.75rem; }
    .section-content {
      padding: 1rem;
      margin-left: 0.5rem;
    }
    .section-decoration { width: 0.5rem; }
    .vision-pillars, .mission-cards { gap: 0.75rem; }
    .vision-banner, .mission-banner {
      padding: 0.75rem;
      margin-bottom: 1rem;
    }
  }

  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .section-title, .section-content {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
`;