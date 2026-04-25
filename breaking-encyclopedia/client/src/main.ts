import './style.css';
import { DbConnection } from './generated';
import type { Dancer, Move, Event, Connection } from './generated/types';

// ============================================================================
// State
// ============================================================================

const state = {
  dancers: [] as Dancer[],
  moves: [] as Move[],
  events: [] as Event[],
  connections: [] as Connection[],
  view: 'grid' as 'grid' | 'timeline',
  searchQuery: '',
  activeNationality: '',
  activeCategory: '',
  selectedDancer: null as Dancer | null,
  isConnected: false,
  timelineRange: [1970, 2025] as [number, number],
};

// ============================================================================
// SpacetimeDB Connection
// ============================================================================

const conn = DbConnection.builder()
  .withUri('ws://127.0.0.1:3000/v1')
  .withDatabaseName('breaking-encyclopedia-v8toy')
  .onConnect((_connection, _identity, _token) => {
    state.isConnected = true;
    updateConnectionStatus();
    console.log('Connected to Breaking Encyclopedia');
  })
  .onDisconnect((_ctx, _error) => {
    state.isConnected = false;
    updateConnectionStatus();
  })
  .onConnectError((_ctx, _err) => {
    console.error('Connection error');
  })
  .build();

// Subscribe to all tables and sync when ready
conn.subscriptionBuilder().onApplied(() => {
  console.log('Subscription applied');
  syncState();
  render();
}).subscribeToAllTables();

// Table change listeners
conn.db.dancer.onInsert((_ctx, row) => {
  if (!state.dancers.find((d: Dancer) => d.handle === row.handle)) {
    state.dancers.push(row);
    render();
  }
});

conn.db.move.onInsert((_ctx, row) => {
  if (!state.moves.find((m: Move) => m.name === row.name)) {
    state.moves.push(row);
    render();
  }
});

conn.db.event.onInsert((_ctx, row) => {
  if (!state.events.find((e: Event) => e.name === row.name)) {
    state.events.push(row);
    render();
  }
});

conn.db.connection.onInsert((_ctx, row) => {
  state.connections.push(row);
  render();
});

function syncState() {
  state.dancers = [...conn.db.dancer.iter()];
  state.moves = [...conn.db.move.iter()];
  state.events = [...conn.db.event.iter()];
  state.connections = [...conn.db.connection.iter()];
}

// ============================================================================
// Helpers
// ============================================================================

function getNationalities(): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const d of state.dancers) {
    map.set(d.nationality, (map.get(d.nationality) || 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

function getCategories(): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const m of state.moves) {
    map.set(m.category, (map.get(m.category) || 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

function filterDancers(): Dancer[] {
  let filtered = state.dancers;

  if (state.activeNationality) {
    filtered = filtered.filter((d: Dancer) => d.nationality === state.activeNationality);
  }

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter((d: Dancer) =>
      d.handle.toLowerCase().includes(q) ||
      d.nationality.toLowerCase().includes(q) ||
      d.crew.toLowerCase().includes(q) ||
      d.bio.toLowerCase().includes(q)
    );
  }

  return filtered.sort((a, b) => a.handle.localeCompare(b.handle));
}

function filterMoves(): Move[] {
  let filtered = state.moves;
  if (state.activeCategory) {
    filtered = filtered.filter((m: Move) => m.category === state.activeCategory);
  }
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter((m: Move) =>
      m.name.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q)
    );
  }
  return filtered;
}

function filterEvents(): Event[] {
  let filtered = state.events.filter((e: Event) =>
    e.year >= state.timelineRange[0] && e.year <= state.timelineRange[1]
  );
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter((e: Event) =>
      e.name.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q)
    );
  }
  return filtered.sort((a, b) => b.year - a.year);
}

function getDancerConnections(handle: string) {
  const incoming = state.connections.filter((c: Connection) => c.toHandle === handle);
  const outgoing = state.connections.filter((c: Connection) => c.fromHandle === handle);
  return { incoming, outgoing };
}

// ============================================================================
// Rendering
// ============================================================================

const app = document.getElementById('app')!;

function render() {
  app.innerHTML = `
    ${renderHeader()}
    <div class="main-layout">
      ${renderSidebar()}
      <main class="content">
        ${state.view === 'grid' ? renderGridView() : renderTimelineView()}
      </main>
    </div>
    ${renderConnectionStatus()}
    ${state.selectedDancer ? renderDancerModal(state.selectedDancer) : ''}
  `;

  attachListeners();
}

function renderHeader() {
  return `
    <header class="app-header">
      <div class="logo">BREAKING<span>DB</span></div>
      <div class="search-container">
        <span class="search-icon">&#128269;</span>
        <input 
          class="search-input" 
          type="text" 
          placeholder="Search dancers, moves, events, nationalities..."
          value="${escapeHtml(state.searchQuery)}"
        />
      </div>
      <div class="header-actions">
        <button class="btn ${state.view === 'grid' ? 'active' : ''}" data-view="grid">Grid</button>
        <button class="btn ${state.view === 'timeline' ? 'active' : ''}" data-view="timeline">Timeline</button>
      </div>
    </header>
  `;
}

function renderSidebar() {
  const nationalities = getNationalities();
  const categories = getCategories();

  return `
    <aside class="sidebar">
      <div class="sidebar-section">
        <div class="sidebar-title">Nationality</div>
        <div class="filter-group">
          <div class="filter-chip ${state.activeNationality === '' ? 'active' : ''}" data-nat="">
            <span>All</span>
            <span class="count">${state.dancers.length}</span>
          </div>
          ${nationalities.map(n => `
            <div class="filter-chip ${state.activeNationality === n.name ? 'active' : ''}" data-nat="${escapeHtml(n.name)}">
              <span>${escapeHtml(n.name)}</span>
              <span class="count">${n.count}</span>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="sidebar-section">
        <div class="sidebar-title">Move Category</div>
        <div class="filter-group">
          <div class="filter-chip ${state.activeCategory === '' ? 'active' : ''}" data-cat="">
            <span>All</span>
            <span class="count">${state.moves.length}</span>
          </div>
          ${categories.map(c => `
            <div class="filter-chip ${state.activeCategory === c.name ? 'active' : ''}" data-cat="${escapeHtml(c.name)}">
              <span>${escapeHtml(c.name)}</span>
              <span class="count">${c.count}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="sidebar-section">
        <div class="sidebar-title">Statistics</div>
        <div class="filter-group">
          <div class="filter-chip" style="cursor: default;">
            <span>Dancers</span>
            <span class="count">${state.dancers.length}</span>
          </div>
          <div class="filter-chip" style="cursor: default;">
            <span>Moves</span>
            <span class="count">${state.moves.length}</span>
          </div>
          <div class="filter-chip" style="cursor: default;">
            <span>Events</span>
            <span class="count">${state.events.length}</span>
          </div>
          <div class="filter-chip" style="cursor: default;">
            <span>Connections</span>
            <span class="count">${state.connections.length}</span>
          </div>
        </div>
      </div>
    </aside>
  `;
}

function renderGridView() {
  const dancers = filterDancers();
  const moves = filterMoves();

  return `
    <div class="view-toggle">
      <button class="btn active">Dancers (${dancers.length})</button>
      <button class="btn">Moves (${moves.length})</button>
    </div>
    
    <div class="grid">
      ${dancers.map(d => `
        <div class="card" data-handle="${escapeHtml(d.handle)}">
          <div class="card-header">
            <div class="card-title">${escapeHtml(d.handle)}</div>
            ${d.isLegend ? '<span class="card-badge badge-legend">Legend</span>' : '<span class="card-badge badge-active">Active</span>'}
          </div>
          <div class="card-meta">
            <div class="card-meta-row">
              <span class="card-meta-label">Nation</span>
              <span>${escapeHtml(d.nationality)}</span>
            </div>
            <div class="card-meta-row">
              <span class="card-meta-label">Era</span>
              <span>${d.eraStart}${d.eraEnd ? `–${d.eraEnd}` : '–present'}</span>
            </div>
            <div class="card-meta-row">
              <span class="card-meta-label">Crew</span>
              <span>${escapeHtml(d.crew)}</span>
            </div>
          </div>
          <div class="card-bio">${escapeHtml(d.bio)}</div>
        </div>
      `).join('')}
    </div>
    
    ${dancers.length === 0 ? `
      <div class="empty-state">
        <div class="empty-state-icon">&#128269;</div>
        <p>No dancers found matching your criteria.</p>
      </div>
    ` : ''}
  `;
}

function renderTimelineView() {
  const events = filterEvents();

  return `
    <div class="timeline-container">
      <div class="timeline-header">
        <div class="timeline-title">Historic Timeline</div>
        <div class="timeline-range">
          <span>${state.timelineRange[0]}</span>
          <span style="color: var(--text-muted);">→</span>
          <span>${state.timelineRange[1]}</span>
        </div>
      </div>
      
      <input 
        type="range" 
        class="timeline-slider" 
        min="1970" 
        max="2025" 
        value="${state.timelineRange[0]}"
        id="timeline-start"
      />
      <input 
        type="range" 
        class="timeline-slider" 
        min="1970" 
        max="2025" 
        value="${state.timelineRange[1]}"
        id="timeline-end"
      />
      
      <div class="timeline-events">
        ${events.map(e => `
          <div class="timeline-event">
            <div class="timeline-event-year">${e.year}</div>
            <div class="timeline-event-content">
              <div class="timeline-event-title">${escapeHtml(e.name)}</div>
              <div class="timeline-event-desc">
                ${escapeHtml(e.location)} · ${escapeHtml(e.description)}
                ${e.winnerHandle !== 'unknown' ? ` · Winner: <strong>${escapeHtml(e.winnerHandle)}</strong>` : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      
      ${events.length === 0 ? `
        <div class="empty-state">
          <div class="empty-state-icon">&#128336;</div>
          <p>No events in this time range.</p>
        </div>
      ` : ''}
    </div>
  `;
}

function renderDancerModal(dancer: Dancer) {
  const { incoming, outgoing } = getDancerConnections(dancer.handle);

  return `
    <div class="modal-overlay" id="modal-overlay">
      <div class="modal">
        <button class="modal-close" id="modal-close">&times;</button>
        
        <div class="modal-header">
          <div class="modal-title">${escapeHtml(dancer.handle)}</div>
          <div class="modal-subtitle">
            ${escapeHtml(dancer.nationality)} · ${dancer.eraStart}${dancer.eraEnd ? `–${dancer.eraEnd}` : '–present'}
            ${dancer.isLegend ? ' · <span style="color: var(--accent-primary);">Legend</span>' : ''}
          </div>
        </div>
        
        <div class="modal-body">
          <div class="modal-section">
            <div class="modal-section-title">Bio</div>
            <p style="line-height: 1.6; color: var(--text-secondary);">${escapeHtml(dancer.bio)}</p>
          </div>
          
          <div class="modal-section">
            <div class="modal-section-title">Crew Affiliations</div>
            <p style="color: var(--text-secondary);">${escapeHtml(dancer.crew)}</p>
          </div>

          <div class="modal-section">
            <div class="modal-section-title">Move Lineage — Learned From</div>
            ${incoming.length > 0 ? `
              <div class="connections-list">
                ${incoming.map((c: Connection) => `
                  <div class="connection-item">
                    <span class="connection-from">${escapeHtml(c.fromHandle)}</span>
                    <span class="connection-arrow">→</span>
                    <span class="connection-to">${escapeHtml(c.moveName)}</span>
                    <span class="connection-meta">${c.year} · ${escapeHtml(c.connectionType)} · strength ${c.strength}/10</span>
                  </div>
                `).join('')}
              </div>
            ` : '<p style="color: var(--text-muted); font-size: 0.9rem;">No recorded influences yet.</p>'}
          </div>

          <div class="modal-section">
            <div class="modal-section-title">Move Lineage — Passed To</div>
            ${outgoing.length > 0 ? `
              <div class="connections-list">
                ${outgoing.map((c: Connection) => `
                  <div class="connection-item">
                    <span class="connection-from">${escapeHtml(c.toHandle)}</span>
                    <span class="connection-arrow">←</span>
                    <span class="connection-to">${escapeHtml(c.moveName)}</span>
                    <span class="connection-meta">${c.year} · ${escapeHtml(c.connectionType)} · strength ${c.strength}/10</span>
                  </div>
                `).join('')}
              </div>
            ` : '<p style="color: var(--text-muted); font-size: 0.9rem;">No recorded transmissions yet.</p>'}
          </div>

          <div class="modal-section">
            <div class="modal-section-title">Game Theory — Pass a Move</div>
            <div class="pass-move-container">
              <div class="pass-move-grid">
                <select class="pass-move-select" id="pass-move-name">
                  <option value="">Select move...</option>
                  ${state.moves.map((m: Move) => `<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)}</option>`).join('')}
                </select>
                <div class="pass-move-divider">→</div>
                <select class="pass-move-select" id="pass-target-handle">
                  <option value="">Target dancer...</option>
                  ${state.dancers.filter((d: Dancer) => d.handle !== dancer.handle).map((d: Dancer) => `<option value="${escapeHtml(d.handle)}">${escapeHtml(d.handle)}</option>`).join('')}
                </select>
              </div>
              <button class="btn btn-primary" id="pass-move-btn" style="width: 100%;">
                Simulate Cultural Transmission
              </button>
              <p style="margin-top: 0.75rem; font-size: 0.8rem; color: var(--text-muted); text-align: center;">
                This creates a hypothetical connection edge in the graph.
              </p>
            </div>
          </div>

          <div class="modal-section">
            <div class="modal-section-title">Footage</div>
            <div class="youtube-placeholder">
              <div class="youtube-placeholder-icon">&#9658;</div>
              <span>YouTube integration placeholder</span>
              <span style="font-size: 0.8rem;">Video segments will be linked here</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderConnectionStatus() {
  return `
    <div class="connection-status">
      <div class="status-dot ${state.isConnected ? 'status-connected' : 'status-disconnected'}"></div>
      <span>${state.isConnected ? 'Live Sync' : 'Offline'}</span>
    </div>
  `;
}

// ============================================================================
// Event Listeners
// ============================================================================

function attachListeners() {
  // Search
  const searchInput = document.querySelector('.search-input') as HTMLInputElement;
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = (e.target as HTMLInputElement).value;
      render();
      // Refocus search after render
      const newInput = document.querySelector('.search-input') as HTMLInputElement;
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(state.searchQuery.length, state.searchQuery.length);
      }
    });
  }

  // View toggle
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.view = (btn as HTMLElement).dataset.view as 'grid' | 'timeline';
      render();
    });
  });

  // Nationality filter
  document.querySelectorAll('[data-nat]').forEach(chip => {
    chip.addEventListener('click', () => {
      state.activeNationality = (chip as HTMLElement).dataset.nat || '';
      render();
    });
  });

  // Category filter
  document.querySelectorAll('[data-cat]').forEach(chip => {
    chip.addEventListener('click', () => {
      state.activeCategory = (chip as HTMLElement).dataset.cat || '';
      render();
    });
  });

  // Dancer cards
  document.querySelectorAll('.card[data-handle]').forEach(card => {
    card.addEventListener('click', () => {
      const handle = (card as HTMLElement).dataset.handle;
      state.selectedDancer = state.dancers.find((d: Dancer) => d.handle === handle) || null;
      render();
    });
  });

  // Modal close
  const modalClose = document.getElementById('modal-close');
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  const modalOverlay = document.getElementById('modal-overlay');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Timeline sliders
  const timelineStart = document.getElementById('timeline-start') as HTMLInputElement;
  const timelineEnd = document.getElementById('timeline-end') as HTMLInputElement;
  if (timelineStart) {
    timelineStart.addEventListener('input', (e) => {
      const val = parseInt((e.target as HTMLInputElement).value);
      if (val <= state.timelineRange[1]) {
        state.timelineRange[0] = val;
        render();
      }
    });
  }
  if (timelineEnd) {
    timelineEnd.addEventListener('input', (e) => {
      const val = parseInt((e.target as HTMLInputElement).value);
      if (val >= state.timelineRange[0]) {
        state.timelineRange[1] = val;
        render();
      }
    });
  }

  // Pass move button
  const passMoveBtn = document.getElementById('pass-move-btn');
  if (passMoveBtn) {
    passMoveBtn.addEventListener('click', () => {
      const moveSelect = document.getElementById('pass-move-name') as HTMLSelectElement;
      const targetSelect = document.getElementById('pass-target-handle') as HTMLSelectElement;
      const moveName = moveSelect?.value;
      const targetHandle = targetSelect?.value;

      if (!moveName || !targetHandle || !state.selectedDancer) return;

      // Call the add_connection reducer
      conn.reducers.addConnection({
        fromHandle: state.selectedDancer.handle,
        toHandle: targetHandle,
        moveName: moveName,
        eventName: 'Simulated Transmission',
        year: new Date().getFullYear(),
        connectionType: 'teaches',
        strength: 5,
      });

      alert(`Simulated: ${state.selectedDancer.handle} teaches ${moveName} to ${targetHandle}`);
    });
  }
}

function closeModal() {
  state.selectedDancer = null;
  render();
}

function updateConnectionStatus() {
  const el = document.querySelector('.connection-status');
  if (el) {
    el.outerHTML = renderConnectionStatus();
    attachListeners();
  }
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ============================================================================
// Init
// ============================================================================

render();
