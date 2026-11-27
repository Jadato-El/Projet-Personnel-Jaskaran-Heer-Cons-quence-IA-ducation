/* Graphiques Chart.js */
(function () {
  if (typeof Chart === 'undefined') return;
  var vert = '#2e9e7a', bleu = '#3b6fb6', orange = '#e08a2e', violet = '#8a5fb5', gris = '#9aa5ad';
  var prof = document.getElementById('graph-profils');
  if (prof) {
    new Chart(prof, {
      type: 'doughnut',
      data: {
        labels: ['Utilisateurs habituels', 'Stratégiques dialogiques', 'Multi-outils', 'Co-penseurs critiques'],
        datasets: [{ data: [25.2, 37.1, 22.1, 15.6], backgroundColor: [gris, bleu, orange, vert], borderColor: '#fff', borderWidth: 2 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: window.innerWidth < 600 ? 'bottom' : 'right', labels: { boxWidth: 14, font: { size: 13 } } },
          tooltip: { callbacks: { label: function (c) { return ' ' + c.label + ' : ' + c.parsed + ' %'; } } }
        }
      }
    });
  }
  var oc = document.getElementById('graph-ocde');
  if (oc) {
    new Chart(oc, {
      type: 'bar',
      data: {
        labels: ['Écoles défavorisées', 'Écoles favorisées'],
        datasets: [{ label: 'Élèves dont la direction signale un manque ou une mauvaise qualité des ressources numériques (%)', data: [30, 20], backgroundColor: [orange, bleu] }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, max: 40, title: { display: true, text: '% des élèves (moyenne OCDE)' } } },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: function (c) { return c.dataIndex === 0 ? ' environ 30 %' : ' moins de 20 %'; } } }
        }
      }
    });
  }
})();
