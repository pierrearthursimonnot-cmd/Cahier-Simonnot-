/**
 * assets/glossaire.js
 * Filtre du glossaire académique unifié : recherche plein texte et filtre par matière.
 * Vanilla JS, aucun appel réseau, aucun stockage.
 */
(() => {
  'use strict';

  const search = document.getElementById('glossary-search');
  const filters = document.getElementById('glossary-filters');
  const list = document.getElementById('glossary-list');
  const status = document.getElementById('glossary-status');

  if (!search || !filters || !list || !status) return;

  const entries = Array.from(list.querySelectorAll('.glossary-entry'));

  function activeMatieres() {
    return Array.from(filters.querySelectorAll('input[type="checkbox"]:checked')).map((box) => box.value);
  }

  function applyFilters() {
    const needle = search.value.trim().toLowerCase();
    const matieres = activeMatieres();
    let visible = 0;
    for (const entry of entries) {
      const entryMatieres = (entry.dataset.matieres || '').split(/\s+/);
      const matchesMatiere = entryMatieres.some((m) => matieres.includes(m));
      const matchesTexte = !needle || entry.textContent.toLowerCase().includes(needle);
      const show = matchesMatiere && matchesTexte;
      entry.hidden = !show;
      if (show) visible += 1;
    }
    status.textContent = `${visible} définition(s) affichée(s) sur ${entries.length}.`;
  }

  search.addEventListener('input', applyFilters);
  filters.addEventListener('change', applyFilters);
  applyFilters();
})();
