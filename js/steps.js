// steps.js - Data and rendering for the problem breakdown steps
const stepsData = [
  {
    icon: 'fa-magnifying-glass-chart',
    title: 'Discovery & Research',
    desc: 'Deep dive into audience, brand values, and competitive landscape.',
    color: '#ff7b5c'
  },
  {
    icon: 'fa-lightbulb',
    title: 'Concept & Sketching',
    desc: 'Rapid ideation with moodboards, sketches, and visual directions.',
    color: '#f9a88b'
  },
  {
    icon: 'fa-pen-ruler',
    title: 'Wireframing & UX',
    desc: 'Low-fidelity blueprints to high-fidelity interactive flows.',
    color: '#3dd6c8'
  },
  {
    icon: 'fa-paintbrush',
    title: 'Visual Design',
    desc: 'Typography, color theory, and composition into pixel-perfect UI.',
    color: '#5b8def'
  }
];

function renderSteps() {
  const container = document.getElementById('stepsContainer');
  if (!container) return;
  
  container.innerHTML = '';
  
  stepsData.forEach((step, index) => {
    const stepDiv = document.createElement('div');
    stepDiv.className = 'step-item';
    stepDiv.innerHTML = `
      <i class="fas ${step.icon} step-icon" style="color: ${step.color};"></i>
      <h3 class="step-title">${step.title}</h3>
      <p class="step-desc">${step.desc}</p>
      <div class="flowchart-lines">
        <i class="fas fa-arrow-right"></i>
        <span style="font-size:0.8rem;">step ${index + 1}</span>
      </div>
    `;
    container.appendChild(stepDiv);
  });
}