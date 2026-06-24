// main.js - Application initialization and event handling
(function() {
  'use strict';

  function setupInteractions() {
    const connectBtn = document.getElementById('connectBtn');
    const exploreBtn = document.getElementById('exploreBtn');
    
    if (connectBtn) {
      connectBtn.addEventListener('click', () => {
        alert('✨ Thank you for reaching out! (demo interaction)');
      });
    }
    
    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => {
        const breakdownSection = document.querySelector('.breakdown-grid');
        if (breakdownSection) {
          breakdownSection.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
        }
      });
    }
  }

  function init() {
    // Render dynamic steps
    if (typeof renderSteps === 'function') {
      renderSteps();
    }
    
    // Initialize particles background
    const canvas = document.getElementById('particle-canvas');
    if (canvas && typeof ParticlesBackground !== 'undefined') {
      ParticlesBackground.init(canvas);
    }
    
    // Setup button interactions
    setupInteractions();
    
    console.log('✅ Designer portfolio initialized — zero AI, pure creativity.');
  }

  // Handle window resize for particles
  window.addEventListener('resize', () => {
    if (typeof ParticlesBackground !== 'undefined') {
      ParticlesBackground.resize();
    }
  });

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();