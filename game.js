
// Objeto com 30+ países para o globo (latitude, longitude)
const paises = {
  'Brasil': { lat: -14.235, lng: -51.925 },
  'Argentina': { lat: -38.416, lng: -63.617 },
  'Estados Unidos': { lat: 37.090, lng: -95.713 },
  'Canadá': { lat: 56.130, lng: -106.347 },
  'México': { lat: 23.635, lng: -102.553 },
  'Portugal': { lat: 39.399, lng: -8.224 },
  'Espanha': { lat: 40.464, lng: -3.749 },
  'França': { lat: 46.228, lng: 2.214 },
  'Alemanha': { lat: 51.166, lng: 10.407 },
  'Itália': { lat: 41.872, lng: 12.567 },
  'Reino Unido': { lat: 55.378, lng: -3.436 },
  'Japão': { lat: 36.205, lng: 138.253 },
  'China': { lat: 35.862, lng: 104.195 },
  'Índia': { lat: 20.594, lng: 78.963 },
  'Austrália': { lat: -25.274, lng: 133.775 },
  'Rússia': { lat: 61.524, lng: 105.319 },
  'África do Sul': { lat: -30.559, lng: 22.938 },
  'Egito': { lat: 26.821, lng: 30.802 },
  'Arábia Saudita': { lat: 23.886, lng: 45.079 },
  'Coreia do Sul': { lat: 35.908, lng: 127.767 },
  'Argentina': { lat: -38.416, lng: -63.617 },
  'Chile': { lat: -35.675, lng: -71.543 },
  'Peru': { lat: -9.190, lng: -75.015 },
  'Colômbia': { lat: 4.571, lng: -74.300 },
  'Venezuela': { lat: 6.424, lng: -66.590 },
  'Uruguai': { lat: -32.523, lng: -55.766 },
  'Paraguai': { lat: -23.442, lng: -58.444 },
  'Bolívia': { lat: -16.290, lng: -63.589 },
  'Equador': { lat: -1.831, lng: -78.183 },
  'Nigéria': { lat: 9.082, lng: 8.675 }
};

let globe = null;
let globeInitialized = false;

function initGlobe() {
  if (globeInitialized || typeof Globe === 'undefined') return;
  
  const globeEl = document.getElementById('globe');
  if (!globeEl) return;
  
  globe = Globe()(globeEl)
    .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
    .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
    .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
    .pointAltitude(0.01)
    .pointRadius(0.5)
    .pointColor(() => 'rgba(255, 214, 0, 0.8)')
    .pointLabel(d => `<div style="color:#fff;background:rgba(0,0,0,0.8);padding:8px;border-radius:4px;">${d.name}</div>`)
    .pointsData([])
    .onGlobeReady(() => {
      globe.controls().autoRotate = true;
      globe.controls().autoRotateSpeed = 0.5;
      globe.pointOfView({ lat: 20, lng: 0, altitude: 2.5 });
    });
  
  globeInitialized = true;
}

function showGlobe(countryName) {
  const country = paises[countryName];
  if (!country || !globe) return;
  
  const globeEl = document.getElementById('globe');
  if (!globeEl) return;
  
  globeEl.style.display = 'block';
  
  // Limpar pontos anteriores e adicionar o novo
  globe.pointsData([
    {
      lat: country.lat,
      lng: country.lng,
      name: countryName,
      color: 'rgba(255, 214, 0, 0.9)'
    }
  ]);
  
  // Centralizar no país
  globe.pointOfView({
    lat: country.lat,
    lng: country.lng,
    altitude: 1.5
  });
  
  // Esconder após 3 segundos
  setTimeout(() => {
    globeEl.style.display = 'none';
  }, 3000);
}

const DEFAULT_TIME = 15;
let ROUND_TIME = DEFAULT_TIME;
let deck = [], index = 0, time = ROUND_TIME, interval = null, running = false, locked = false, paused = false;
let attempts = new Map(), roundWinners = [], totalPlayers = new Map(), totals = new Map();
let ws = null, reconnectAttempts = 0;
const MAX_RECONNECT = 10, RECONNECT_DELAY = 5000;
let tickTockInterval = null;
let revealedLetters = 0;

// Registro do recordista (persistente via localStorage)
let recordHolder = null;
try {
  const saved = localStorage.getItem('adivinha_bandeira_record');
  if (saved) recordHolder = JSON.parse(saved);
} catch (e) {}

function saveRecordHolder() {
  try {
    if (recordHolder) {
      localStorage.setItem('adivinha_bandeira_record', JSON.stringify(recordHolder));
    }
  } catch (e) {}
}

function updateRecordPanel() {
  const avatarEl = $('recordPanel')?.querySelector('.record-avatar');
  const nameEl = $('recordPanel')?.querySelector('.record-name');
  const scoreEl = $('recordPanel')?.querySelector('#recordScore');
  if (!avatarEl || !nameEl || !scoreEl) return;
  
  if (recordHolder) {
    if (recordHolder.avatar) {
      avatarEl.innerHTML = `<img src="${esc(recordHolder.avatar)}" alt="">`;
    } else {
      avatarEl.innerHTML = `<div class="record-avatar-fallback">${esc(recordHolder.name.replace('@', '').slice(0, 2).toUpperCase())}</div>`;
    }
    nameEl.textContent = recordHolder.name;
    scoreEl.textContent = recordHolder.points;
  } else {
    avatarEl.innerHTML = `<div class="record-avatar-fallback">—</div>`;
    nameEl.textContent = '—';
    scoreEl.textContent = '0';
  }
}

function checkAndUpdateRecord() {
  // Encontra o campeão da partida atual (maior pontuação total)
  const champion = [...totals.values()].sort((a, b) => b.points - a.points || a.order - b.order)[0];
  if (!champion) return;
  
  const championPoints = champion.points;
  
  // Se não há recordista ou campeão bateu o recorde (estritamente maior)
  if (!recordHolder || championPoints > recordHolder.points) {
    recordHolder = {
      name: champion.name,
      avatar: champion.avatar || '',
      points: championPoints
    };
    saveRecordHolder();
    updateRecordPanel();
  }
}

const $ = id => document.getElementById(id);
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&', '<': '<', '>': '>', '"': '"', "'": "'"
  }[c]));
}

function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function av(p, cls = 'avatar') {
  return p.avatar ? `<img class="${cls}" src="${esc(p.avatar)}" alt="">` : `<span class="${cls} avatar-fallback">${esc((p.name || '??').replace('@', '').slice(0, 2).toUpperCase())}</span>`;
}

function renderFlag() {
  const q = deck[index];
  $('flag').innerHTML = q.flagAsset ? `<img src="${esc(q.flagAsset)}" alt="${esc(q.name)}">` : esc(q.flag);
}

function renderAttempts() {
  const a = [...attempts.values()];
  $('attemptCount').textContent = a.length;
  $('attempts').innerHTML = a.slice(-8).map(p => av(p)).join('');
  const ac2 = $('attemptCount2');
  if (ac2) ac2.textContent = a.length;
}

function row(p, i, pts) {
  return `<div class="row"><span class="pos">#${i + 1}</span>${av(p)}<span class="name">${esc(p.name)}</span><span class="pts">${pts} PTS</span></div>`;
}

function renderRanks() {
  const rr = roundWinners.slice(0, 5);
  $('roundRanking').innerHTML = rr.length ? rr.map((p, i) => row(p, i, p.points)).join('') : '<div class="empty">Quem acertar aparece aqui</div>';
  const tr = [...totals.values()].sort((a, b) => b.points - a.points || a.order - b.order).slice(0, 5);
  $('totalRanking').innerHTML = tr.length ? tr.map((p, i) => row(p, i, p.points)).join('') : '<div class="empty">Ranking da partida aguardando</div>';
}

function renderHitAvatars() {
  const hitAvatars = $('hitAvatars');
  const hitCount = $('hitCount');
  if (!hitAvatars) return;

  if (roundWinners.length === 0) {
    hitAvatars.innerHTML = '';
    if (hitCount) hitCount.textContent = 0;
    return;
  }

  if (hitCount) hitCount.textContent = roundWinners.length;

  hitAvatars.innerHTML = roundWinners.map(w =>
    `<div class="hit-avatar-wrap">
      ${w.avatar ? `<img class="hit-avatar" src="${esc(w.avatar)}" alt="">` : `<span class="hit-avatar hit-avatar-fallback">${esc(w.name.replace('@', '').slice(0, 2).toUpperCase())}</span>`}
      <span class="hit-name">${esc(w.name)}</span>
    </div>`
  ).join('');
}

function buildHint(answer, revealCount = 0) {
  const chars = [...answer];
  let out = '';
  let revealed = 0;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (/[A-Za-zÀ-ÿ]/.test(c)) {
      if (revealed < revealCount) {
        out += c.toUpperCase();
        revealed++;
      } else {
        out += '_';
      }
    } else {
      out += c === ' ' ? '  ' : c;
    }
  }
  return out;
}

function render() {
  const q = deck[index];
  $('roundNumber').textContent = index + 1;
  $('roundTotal').textContent = deck.length;
  $('timer').textContent = time;
  $('progressBar').style.width = `${Math.max(0, time / ROUND_TIME * 100)}%`;
  renderFlag();
  renderAttempts();
  renderRanks();
  renderHitAvatars();

  // Show hint with underscores - controlled by revealedLetters
  const hintEl = $('hint');
  if (hintEl && deck[index]) {
    hintEl.textContent = buildHint(deck[index].name, revealedLetters);
  }
}

function start() {
  clearInterval(interval);
  interval = null;
  deck = shuffle(COUNTRIES);
  index = 0;
  running = false;
  locked = false;
  paused = false;
  newQuestion();
}

function newQuestion() {
  clearInterval(interval);
  attempts.clear();
  roundWinners = [];
  locked = false;
  paused = false;
  time = ROUND_TIME;
  revealedLetters = 0; // Reset revealed letters for new question
  $('hint').textContent = '';
  $('message').textContent = 'VALENDO!';
  $('message').className = 'message';

  // Show initial hint with all underscores (no letters revealed)
  const q = deck[index];
  if (q) {
    renderFlag();
    $('hint').textContent = buildHint(q.name, 0);
  }

  render();
  interval = setInterval(tick, 1000);
  running = true;
  startTickTock();
}

function tick() {
  if (paused || locked) return;

  // Nunca deixa o cronômetro passar de 0.
  time = Math.max(0, time - 1);
  render();

  if (time === 0) {
    clearInterval(interval);
    interval = null;
    running = false;
    locked = true;
    stopTickTock();
    timeUp();
  }
}

function timeUp() {
  // A rodada terminou: remove imediatamente os avatares da área do jogo.
  // Mantemos uma cópia apenas para exibir o ranking final no overlay.
  const winners = roundWinners.slice();
  roundWinners = [];
  renderHitAvatars();
  if (winners.length > 0) {
    showOverlay(winners);
  } else {
    showOverlay(null);
  }
}

function showOverlay(winners) {
  const ov = $('winnerOverlay');
  const q = deck[index];
  const countryName = q ? q.name.toUpperCase() : '';
  const winnerCount = winners?.length || 0;

  let winnersHtml = '';

  // 1. BANDEIRA NO TOPO (retangular, centralizada) - usa flagAsset se tiver, senão emoji flag
  let flagHtml = '';
  if (q) {
    if (q.flagAsset) {
      flagHtml = `<img class="winner-flag-top" src="${esc(q.flagAsset)}" alt="${esc(q.name)}">`;
    } else if (q.flag) {
      flagHtml = `<div class="winner-flag-top winner-flag-emoji">${esc(q.flag)}</div>`;
    }
  }

  if (winners && winners.length > 0) {
    // 2. MENSAGEM DE RESULTADO
    const messageHtml = `
      <div class="winner-result-message">
        <div class="winner-status correct">CORRETO!</div>
        <div class="winner-answer-line">A resposta era: <strong>${esc(countryName)}</strong></div>
      </div>
    `;

    // 3. PRIMEIRO COLOCADO - CARTÃO DOURADO HORIZONTAL
    const first = winners[0];
    const firstHtml = `
      <div class="winner-first-card">
        <div class="winner-first-left">
          ${first.avatar
            ? `<img class="winner-first-avatar" src="${esc(first.avatar)}" alt="">`
            : `<div class="winner-first-avatar-fallback">${esc(first.name.replace('@', '').slice(0, 2).toUpperCase())}</div>`
          }
          <div class="winner-first-info">
            <div class="winner-first-name">${esc(first.name)}</div>
            <div class="winner-first-sub">primeiro a acertar!</div>
          </div>
        </div>
        <div class="winner-first-right">
          <span class="winner-first-medal">🥇</span>
          <span class="winner-first-points">+${first.points} pts</span>
        </div>
      </div>
    `;

    // 4. CONTAGEM DE ACERTOS
    const countHtml = `
      <div class="winner-count-total">${winnerCount} ACERTARAM!</div>
    `;

    // 5. DEMAIS PARTICIPANTES - GRADE 3 COLUNAS
    let othersHtml = '';
    if (winners.length > 1) {
      othersHtml = `
        <div class="winner-others-grid">
          ${winners.slice(1).map((w, i) => {
            const pos = i + 2;
            const medal = pos === 2 ? '🥈' : pos === 3 ? '🥉' : `#${pos}`;
            return `
              <div class="winner-other-card">
                <div class="winner-other-avatar-wrap">
                  ${w.avatar
                    ? `<img class="winner-other-avatar" src="${esc(w.avatar)}" alt="">`
                    : `<div class="winner-other-avatar-fallback">${esc(w.name.replace('@', '').slice(0, 2).toUpperCase())}</div>`
                  }
                </div>
                <div class="winner-other-name">${esc(w.name)}</div>
                <div class="winner-other-medal">${medal}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    winnersHtml = flagHtml + messageHtml + firstHtml + countHtml + othersHtml;
  } else {
    // NINGUÉM ACERTOU
    winnersHtml = `
      ${flagHtml}
      <div class="winner-result-message">
        <div class="winner-status timeout">ACABOU O TEMPO!</div>
        <div class="winner-answer-line">A resposta era: <strong>${esc(countryName)}</strong></div>
      </div>
      <div class="winner-empty-message">NINGUÉM ACERTOU!</div>
    `;
  }

  $('winnerContent').innerHTML = winnersHtml;
  $('winnerOverlay').classList.add('show');
  let n = 3;
  $('nextCountdown').textContent = n;
  const t = setInterval(() => {
    n--;
    $('nextCountdown').textContent = Math.max(n, 0);
    if (n <= 0) {
      clearInterval(t);
      $('winnerOverlay').classList.remove('show');
      advance();
    }
  }, 1000);
}

function advance() {
  index++;
  if (index >= deck.length) {
    // Partida completa terminou - verifica e atualiza recorde
    checkAndUpdateRecord();
    deck = shuffle(COUNTRIES);
    index = 0;
  }
  newQuestion();
}

function addChat(p, message) {
  const el = document.createElement('div');
  el.className = 'chat-msg';
  el.innerHTML = p.avatar ? `<img src="${esc(p.avatar)}" alt=""><b>${esc(p.name)}</b><span>${esc(message)}</span>` : `<b>${esc(p.name)}</b><span>${esc(message)}</span>`;
  $('chatList').prepend(el);
  while ($('chatList').children.length > 4) $('chatList').lastChild.remove();
}

function attempt(username, message, avatar = '') {
  // Mostrar globo quando alguém acerta
  const q = deck[index];
  if (q && [q.name, ...(q.aliases || [])].map(norm).includes(norm(message))) {
    showGlobe(q.name);
  }
  if (!running || locked) return false;
  const name = String(username || '@Jogador').startsWith('@') ? String(username) : '@' + String(username);
  const key = norm(name);
  const pAttempt = { key, name, avatar };
  addChat(pAttempt, message);
  if (!attempts.has(key)) {
    attempts.set(key, pAttempt);
    renderAttempts();
  }
  const q = deck[index];
  const correct = [q.name, ...(q.aliases || [])].map(norm).includes(norm(message));
  if (!correct) return false;
  if (roundWinners.some(p => p.key === key)) return true;
  // REMOVIDO: limite de 5 vencedores

  const points = [5, 3, 3, 3, 3][Math.min(roundWinners.length, 4)];
  const p = totals.get(key) || { key, name, avatar, points: 0, order: totals.size };
  if (avatar) p.avatar = avatar;
  p.points += points;
  totals.set(key, p);
  const w = { key, name: p.name, avatar: p.avatar, points };
  roundWinners.push(w);

  renderHitAvatars();
  renderRanks();

  $('message').textContent = '';
  $('message').className = 'message';

  return true;
}

window.handleChatMessage = (username, message, avatarUrl = '') => attempt(username, message, avatarUrl || '');

// FIX: Gift revela letras baseado no count (streak/múltiplos)
function revealHint() {
  const n = deck[index]?.name || '';
  if (!n) return;

  // Count how many letters are in the answer (only alphabetic chars)
  const letterCount = [...n].filter(c => /[A-Za-zÀ-ÿ]/.test(c)).length;

  if (revealedLetters < letterCount) {
    revealedLetters++;
    $('hint').textContent = buildHint(deck[index].name, revealedLetters);
    try {
      const A = window.AudioContext || window.webkitAudioContext, c = new A(), o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = 880; g.gain.value = .025;
      o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .08);
    } catch (e) {}
  }
}

// FIX: handleGiftEvent agora aceita giftData e faz loop pelo count
window.handleGiftEvent = (giftData) => {
  const count = giftData?.count || 1;
  for (let i = 0; i < count; i++) {
    revealHint();
  }
};

function startTickTock() {
  stopTickTock();
  playTick();
  tickTockInterval = setInterval(playTick, 1000);
}

function stopTickTock() {
  if (tickTockInterval) {
    clearInterval(tickTockInterval);
    tickTockInterval = null;
  }
}

function playTick() {
  try {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    const c = new A(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = 750;
    o.type = 'sine';
    g.gain.value = 0.018;
    o.connect(g);
    g.connect(c.destination);
    o.start();
    o.stop(c.currentTime + 0.07);
  } catch (e) {}
}

function connectBridge(bridgeUrl, tiktokUsername) {
  if (ws) { ws.close(); ws = null; }
  console.log('[GAME] Conectando ao bridge:', bridgeUrl);
  ws = new WebSocket(bridgeUrl);
  ws.onopen = () => {
    console.log('[GAME] Conectado ao bridge');
    reconnectAttempts = 0;
    setLiveStatus('connecting', 'CONECTANDO...');
    const httpUrl = bridgeUrl.replace('wss:', 'https:').replace('ws:', 'http:');
    fetch(httpUrl + '/connect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: tiktokUsername })
    }).then(r => r.json()).then(data => console.log('[GAME] Bridge:', data)).catch(err => console.error('[GAME] Erro connect:', err));
  };
  ws.onmessage = (event) => {
    try {
      handleBridgeEvent(JSON.parse(event.data));
    } catch (e) {
      console.error('[GAME] Parse error:', e);
    }
  };
  ws.onclose = () => {
    console.log('[GAME] Desconectado, reconectando...');
    ws = null;
    setLiveStatus('disconnected', 'DESCONECTADO');
    if (reconnectAttempts < MAX_RECONNECT) {
      reconnectAttempts++;
      setTimeout(() => connectBridge(bridgeUrl, tiktokUsername), RECONNECT_DELAY);
    }
  };
  ws.onerror = (err) => console.error('[GAME] WS error:', err);
}

function handleBridgeEvent(event) {
  switch (event.type) {
    case 'comment':
      console.log('[GAME] Chat:', event.nickname, event.comment);
      attempt(event.nickname, event.comment, event.avatar);
      break;
    case 'gift':
      console.log('[GAME] Gift:', event.nickname, event.giftName, 'x' + event.count);
      // FIX: passa event completo para handleGiftEvent fazer o loop
      window.handleGiftEvent(event);
      break;
    case 'like':
    case 'follow':
    case 'share':
      break;
    case 'bridge_status':
      setLiveStatus(event.status, event.reason || event.error || event.username);
      break;
  }
}

function setLiveStatus(status, text) {
  const dot = $('liveDot'), txt = $('liveText');
  if (!dot || !txt) return;
  dot.className = 'live-dot ' + status;
  txt.textContent = text || status;
}

$('start').onclick = start;
$('next').onclick = advance;
$('demoSend').onclick = () => {
  const m = $('demoMessage').value.trim();
  if (m) {
    handleChatMessage($('demoUser').value, m, $('demoAvatar').value.trim());
    $('demoMessage').value = '';
  }
};
$('demoMessage').addEventListener('keydown', e => {
  if (e.key === 'Enter') $('demoSend').click();
});
$('giftTip').onclick = revealHint;
$('adminToggle').onclick = () => $('admin').classList.toggle('hidden');
$('adminClose').onclick = () => $('admin').classList.add('hidden');
$('pause').onclick = () => {
  paused = !paused;
  $('pause').textContent = paused ? 'CONTINUAR' : 'PAUSAR';
  if (paused) stopTickTock();
  else startTickTock();
};
$('reset').onclick = () => {
  totals.clear();
  start();
};
$('showAnswer').onclick = () => {
  if (!running || locked) return;
  const q = deck[index];
  if (!q) return;
  $('hint').textContent = q.name.toUpperCase();
  $('message').textContent = `RESPOSTA REVELADA: ${q.name.toUpperCase()}`;
  $('message').className = 'message timeout';
};
$('timeInput').onchange = e => {
  ROUND_TIME = Math.max(3, Math.min(120, +e.target.value || 15));
  time = ROUND_TIME;
  render();
};

$('adminMsgSend').onclick = () => {
  const msg = $('adminMsgInput')?.value?.trim();
  if (!msg) return;
  showAdminMessage(msg);
  $('adminMsgInput').value = '';
};

function showAdminMessage(text) {
  const el = $('message');
  if (!el) return;
  el.textContent = text;
  el.className = 'message admin-msg';
  clearTimeout(window._adminMsgTimeout);
  window._adminMsgTimeout = setTimeout(() => {
    if (el.className === 'message admin-msg') {
      el.textContent = '';
      el.className = 'message';
    }
  }, 15000);
}

const modeToggle = $('modeToggle'), modeLabel = $('modeLabel');
function setDevMode(enabled) {
  if (!modeToggle) return;
  modeToggle.checked = !!enabled;
  $('testChat').classList.toggle('hidden', !modeToggle.checked);
  if (modeLabel) modeLabel.textContent = modeToggle.checked ? 'Modo Desenvolvimento (chat teste visível)' : 'Modo Normal (chat teste oculto)';
}
if (modeToggle) {
  setDevMode(modeToggle.checked);
  modeToggle.onchange = () => setDevMode(modeToggle.checked);
}

// ATUALIZADO: URL do Render e @ do streamer
const BRIDGE_CONFIG = {
  url: 'wss://jogo3-e6uq.onrender.com',
  tiktokUsername: 'truecrimevideosreal'
};

if (BRIDGE_CONFIG.url !== 'wss://SEU_BRIDGE.onrender.com') {
  connectBridge(BRIDGE_CONFIG.url, BRIDGE_CONFIG.tiktokUsername);
} else {
  console.log('[GAME] Configure BRIDGE_CONFIG no game.js');
}

if (window.COUNTRIES?.length) {
  deck = shuffle(COUNTRIES);
  render();
  updateRecordPanel();
}

// Inicializar o globo quando a página carregar
window.addEventListener('load', () => {
  setTimeout(initGlobe, 500);
});
