/**
 * projects.js
 * Defines project data and renders the project grid on the main page.
 * To add/edit projects, update the PROJECTS array below.
 */

const PROJECTS = [
  {
    id: 'garage-lobster',
    title: 'Garage Lobster',
    desc: 'A web app that helps DIYers and car enthusiasts keep helpful logs of their cars\' maintenance and modifications.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Three.js'],
    github: 'https://github.com/Trevor2492/garagelobster',
    live: 'https://garagelobster.vercel.app/',
    page: 'projects/garage-lobster',
    featured: true,
    image: { src: 'img/garageLobsterLogo.png', alt: 'Garage Lobster logo', width: 413, height: 95 },
  },
  {
    id: 'meal-planner',
    title: 'Meal Planner App',
    desc: 'Helps users plan daily meals with a randomized list. Firestore as the database for real-time add/remove of meals.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Trevor2492/meal-prep',
    live: 'https://trevor2492.github.io/upgraded-meal-planner/',
    page: 'projects/meal-planner',
  },
  {
    id: 'amazon-price-checker',
    title: 'Amazon Price Checker',
    desc: 'Command-line tool that scrapes Amazon product URLs and logs their current prices for comparison.',
    tags: ['Node.js', 'Puppeteer', 'CLI'],
    github: 'https://github.com/Trevor2492/amazon-price-checker',
    live: null,
    page: 'projects/amazon-price-checker',
  },
];

// SVG icon for all project cards
const FOLDER_ICON = `
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
</svg>`;

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = PROJECTS.map(p => `
    <a href="${p.page}" class="project-card${p.featured ? ' project-card--featured' : ''} fade-in">
      <div class="project-card__header">
        <div class="project-card__icon">${FOLDER_ICON}</div>
        <div class="project-card__meta">
          ${p.featured ? '<span class="project-card__badge"><span aria-hidden="true">★</span> Featured</span>' : ''}
          <span class="project-card__arrow">↗</span>
        </div>
      </div>
      <div class="project-card__body">
        <div class="project-card__content">
          <h3 class="project-card__title">${p.title}</h3>
          <p class="project-card__desc">${p.desc}</p>
          <div class="project-card__tags">
            ${p.tags.map(t => `<span class="project-card__tag">${t}</span>`).join('')}
          </div>
        </div>
        ${p.image ? `
        <div class="project-card__media">
          <img src="${p.image.src}" alt="${p.image.alt}" width="${p.image.width}" height="${p.image.height}" loading="lazy" />
        </div>` : ''}
      </div>
    </a>
  `).join('');
}

renderProjects();
