/* Evony Tools hub — loads the tool catalogue from tools.json and renders
   a searchable card grid. Runs entirely client-side; no build step. */
(function () {
  'use strict';

  var TOOLS_URL = 'tools.json';

  var container = document.getElementById('tools-container');
  var searchInput = document.getElementById('search');

  var allTools = [];

  /* Turns a status label such as "Coming Soon" into a usable class name
     ("status-coming-soon"). A raw label would break as a class attribute
     because the space splits it into two separate classes. */
  function statusClass(status) {
    return 'status-' + String(status || 'unknown').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null && text !== '') {
      node.textContent = text;
    }
    return node;
  }

  function buildCard(tool) {
    var card = element('article', 'tool-card');

    var icon = element('div', 'icon', tool.icon || '🔧');
    icon.setAttribute('aria-hidden', 'true');
    card.appendChild(icon);

    card.appendChild(element('h3', null, tool.title || 'Untitled tool'));

    if (tool.description) {
      card.appendChild(element('p', null, tool.description));
    }

    if (tool.category) {
      card.appendChild(element('div', 'category', tool.category));
    }

    if (tool.status) {
      card.appendChild(element('div', 'status ' + statusClass(tool.status), tool.status));
    }

    if (tool.version) {
      card.appendChild(element('p', 'version', 'Version ' + tool.version));
    }

    if (tool.url) {
      var link = element('a', null, 'Launch');
      link.href = tool.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', 'Launch ' + (tool.title || 'tool') + ' (opens in a new tab)');
      card.appendChild(link);
    } else {
      card.appendChild(element('p', 'unavailable', 'Not yet available'));
    }

    return card;
  }

  function showMessage(message) {
    container.replaceChildren(element('p', 'grid-message', message));
  }

  function displayTools(tools) {
    if (!tools.length) {
      showMessage('No tools match that search.');
      return;
    }
    var fragment = document.createDocumentFragment();
    tools.forEach(function (tool) {
      fragment.appendChild(buildCard(tool));
    });
    container.replaceChildren(fragment);
  }

  function matches(tool, query) {
    return [tool.title, tool.description, tool.category]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(query);
  }

  function handleSearch() {
    var query = searchInput.value.trim().toLowerCase();
    displayTools(query ? allTools.filter(function (tool) { return matches(tool, query); }) : allTools);
  }

  function init() {
    if (!container) {
      return;
    }

    showMessage('Loading tools…');

    fetch(TOOLS_URL)
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Request failed with status ' + response.status);
        }
        return response.json();
      })
      .then(function (tools) {
        allTools = Array.isArray(tools) ? tools : [];
        displayTools(allTools);
        if (searchInput) {
          searchInput.addEventListener('input', handleSearch);
        }
      })
      .catch(function () {
        showMessage('The tool list could not be loaded. Please refresh the page to try again.');
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
