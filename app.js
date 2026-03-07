fetch('data.json')
  .then(res => res.json())
  .then(data => {
    buildCouts(data.couts);
    buildStats(data.espace, data.vitesse, data.sante);
    buildAlternatives(data.contextes);
    buildAccordion(data.idees_recues);
    buildActions(data.actions);
  });

function buildCouts({ voiture, alternatives }) {
  document.getElementById('cout-voiture').textContent = voiture.annuel.toLocaleString('fr-FR');
  document.getElementById('cout-source').textContent = voiture.source;

  const container = document.getElementById('cout-cards');

  // Voiture card (highlighted)
  const carCard = document.createElement('div');
  carCard.className = 'cost-card highlight';
  carCard.innerHTML = `
    <span class="amount">${voiture.annuel.toLocaleString('fr-FR')} €</span>
    <span class="label">Voiture</span>
    <small style="font-size:0.75rem;color:#999;margin-top:0.5rem">${voiture.detail}</small>
  `;
  container.appendChild(carCard);

  alternatives.forEach(({ label, annuel }) => {
    const card = document.createElement('div');
    card.className = 'cost-card';
    card.innerHTML = `
      <span class="amount">${annuel.toLocaleString('fr-FR')} €</span>
      <span class="label">${label}</span>
    `;
    container.appendChild(card);
  });
}

function buildStats(espace, vitesse, sante) {
  document.getElementById('stat-espace').textContent = espace.voiture_garee_m2;
  document.getElementById('stat-espace-source').textContent = espace.source;
  document.getElementById('stat-vitesse').textContent = vitesse.voiture_ville_kmh;
  document.getElementById('stat-vitesse-source').textContent = vitesse.source;
  document.getElementById('stat-morts').textContent = sante.morts_route_2023.toLocaleString('fr-FR');
  document.getElementById('stat-sante-source').textContent = sante.source;
}

function buildAlternatives(contextes) {
  const tabs = document.querySelectorAll('.tab-btn');
  const list = document.getElementById('alternatives-list');

  function render(key) {
    const { alternatives } = contextes[key];
    list.innerHTML = alternatives.map(({ label, description }) => `
      <div class="alt-item">
        <strong>${label}</strong>
        <p>${description}</p>
      </div>
    `).join('');
  }

  render('urbain');

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.context);
    });
  });
}

function buildAccordion(idees) {
  const container = document.getElementById('accordion');
  container.innerHTML = idees.map(({ mythe, realite }) => `
    <div class="accordion-item">
      <button class="accordion-header">
        <span>${mythe}</span>
        <span class="accordion-icon">+</span>
      </button>
      <div class="accordion-body">${realite}</div>
    </div>
  `).join('');

  container.querySelectorAll('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('open');
    });
  });
}

function buildActions(actions) {
  const list = document.getElementById('actions-list');
  list.innerHTML = actions.map(({ label, url }) => `
    <li><a href="${url}" target="_blank" rel="noopener">${label} →</a></li>
  `).join('');
}
