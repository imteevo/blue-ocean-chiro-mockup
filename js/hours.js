/**
 * Loads hours.json and renders into #hours-list (homepage hours card).
 * Fallback HTML stays visible if fetch fails (file:// or offline).
 */
(function () {
  function renderHours(data) {
    var el = document.getElementById('hours-list');
    if (!el || !data) return;

    var groups = data.displayGroups;
    if (!groups || !groups.length) return;

    var html = '';
    groups.forEach(function (g, i) {
      var border = i === 0 ? 'border-b border-ocean-100/50 pb-4' : 'pt-1';
      html += '<div class="flex justify-between items-start ' + border + '">';
      html += '<span class="text-[11px] font-semibold text-slate-600 uppercase tracking-wider mt-1">' + escapeHtml(g.label) + '</span>';
      html += '<div class="text-right">';
      (g.lines || []).forEach(function (line) {
        html += '<p class="text-sm font-medium text-slate-700">' + escapeHtml(line) + '</p>';
      });
      if (g.note) {
        html += '<span class="text-[10px] text-ocean-500 font-medium italic lowercase">' + escapeHtml(g.note) + '</span>';
      }
      html += '</div></div>';
    });
    el.innerHTML = html;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function load() {
    var path = document.body.getAttribute('data-hours-src') || 'hours.json';
    fetch(path)
      .then(function (r) {
        if (!r.ok) throw new Error('hours fetch failed');
        return r.json();
      })
      .then(renderHours)
      .catch(function () {
        /* keep static fallback already in HTML */
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
  } else {
    load();
  }
})();
