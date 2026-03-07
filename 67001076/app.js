/* =============================================
   REAL MADRID CF — APP.JS
   Temporada 2025/26
   ============================================= */

// ============================================
// 1. NAVEGACIÓN ENTRE SECCIONES
// ============================================
function showSection(id) {
  // Ocultar todas las secciones
  document.querySelectorAll('section').forEach(function (sec) {
    sec.classList.remove('visible');
  });

  // Mostrar la sección elegida
  var target = document.getElementById(id);
  if (target) target.classList.add('visible');

  // Actualizar botones del nav
  document.querySelectorAll('.nav-links button').forEach(function (btn) {
    btn.classList.remove('active');
  });

  var activeBtn = document.getElementById('btn-' + id);
  if (activeBtn) activeBtn.classList.add('active');

  // Scroll suave al inicio
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// 2. PESTAÑAS JUGADORES (Masculino / Femenino)
// ============================================
function showPlayers(gender, clickedBtn) {
  var masc = document.getElementById('players-masc');
  var fem  = document.getElementById('players-fem');

  if (gender === 'masc') {
    masc.classList.replace('hidden-grid', 'visible-grid');
    fem.classList.replace('visible-grid', 'hidden-grid');
  } else {
    fem.classList.replace('hidden-grid', 'visible-grid');
    masc.classList.replace('visible-grid', 'hidden-grid');
  }

  // Actualizar botones de pestaña
  document.querySelectorAll('.gender-tabs .tab-btn').forEach(function (b) {
    b.classList.remove('active');
  });
  clickedBtn.classList.add('active');
}

// ============================================
// 3. PESTAÑAS TABLA (La Liga / Champions)
// ============================================
function showTable(league, clickedBtn) {
  var laliga = document.getElementById('table-laliga');
  var ucl    = document.getElementById('table-ucl');

  if (league === 'laliga') {
    laliga.classList.remove('hidden-table');
    ucl.classList.add('hidden-table');
  } else {
    ucl.classList.remove('hidden-table');
    laliga.classList.add('hidden-table');
  }

  document.querySelectorAll('.league-tabs .tab-btn').forEach(function (b) {
    b.classList.remove('active');
  });
  clickedBtn.classList.add('active');
}

// ============================================
// 4. DATOS DE POSICIONES
// ============================================

// La Liga 2024/25 (datos reales actualizados)
var laligaStandings = [
  { rank: 1,  name: 'FC Barcelona',        w: 20, d: 1, l: 4,  pts: 61 },
  { rank: 2,  name: 'Real Madrid',          w: 19, d: 3, l: 3,  pts: 60 },
  { rank: 3,  name: 'Villarreal CF',        w: 16, d: 3, l: 6,  pts: 51 },
  { rank: 4,  name: 'Atlético Madrid',      w: 14, d: 6, l: 5,  pts: 48 },
  { rank: 5,  name: 'Real Betis',           w: 11, d: 9, l: 5,  pts: 42 },
  { rank: 6,  name: 'Celta de Vigo',        w:  9, d:10, l: 6,  pts: 37 },
  { rank: 7,  name: 'Espanyol',             w: 10, d: 5, l:10,  pts: 35 },
  { rank: 8,  name: 'Athletic Bilbao',      w: 10, d: 4, l:11,  pts: 34 },
  { rank: 9,  name: 'CA Osasuna',           w:  9, d: 6, l:10,  pts: 33 },
  { rank: 10, name: 'Real Sociedad',        w:  8, d: 8, l: 9,  pts: 32 },
  { rank: 11, name: 'Sevilla FC',           w:  8, d: 5, l:12,  pts: 29 },
  { rank: 12, name: 'Getafe CF',            w:  8, d: 5, l:12,  pts: 29 },
  { rank: 13, name: 'Girona FC',            w:  7, d: 8, l: 9,  pts: 29 },
  { rank: 14, name: 'Rayo Vallecano',       w:  6, d: 8, l:10,  pts: 26 },
  { rank: 15, name: 'Deportivo Alavés',     w:  7, d: 5, l:12,  pts: 26 },
  { rank: 16, name: 'Valencia CF',          w:  6, d: 8, l:11,  pts: 26 },
  { rank: 17, name: 'Elche CF',             w:  5, d:10, l:10,  pts: 25 },
  { rank: 18, name: 'RCD Mallorca',         w:  6, d: 6, l:13,  pts: 24 },
  { rank: 19, name: 'Levante UD',           w:  4, d: 6, l:15,  pts: 18 },
  { rank: 20, name: 'Real Oviedo',          w:  3, d: 8, l:13,  pts: 17 },
];

// Champions League 2024/25 (datos reales actualizados)
var championsStandings = [
  { rank: 1,  name: 'Arsenal FC',           w: 8, d: 0, l: 0, pts: 24 },
  { rank: 2,  name: 'Bayern Munich',        w: 7, d: 0, l: 1, pts: 21 },
  { rank: 3,  name: 'Liverpool FC',         w: 6, d: 0, l: 2, pts: 18 },
  { rank: 4,  name: 'Tottenham Hotspur',    w: 5, d: 2, l: 1, pts: 17 },
  { rank: 5,  name: 'FC Barcelona',         w: 5, d: 1, l: 2, pts: 16 },
  { rank: 6,  name: 'Chelsea FC',           w: 5, d: 1, l: 2, pts: 16 },
  { rank: 7,  name: 'Manchester City',      w: 5, d: 1, l: 2, pts: 16 },
  { rank: 8,  name: 'Sporting CP',          w: 5, d: 1, l: 2, pts: 16 },
  { rank: 9,  name: 'Real Madrid',          w: 5, d: 0, l: 3, pts: 15 },
  { rank: 10, name: 'Inter Milano',         w: 5, d: 0, l: 3, pts: 15 },
  { rank: 11, name: 'Paris Saint-Germain',  w: 4, d: 2, l: 2, pts: 14 },
  { rank: 12, name: 'Newcastle United',     w: 4, d: 2, l: 2, pts: 14 },
  { rank: 13, name: 'Juventus',             w: 3, d: 4, l: 1, pts: 13 },
  { rank: 14, name: 'Atlético Madrid',      w: 4, d: 1, l: 3, pts: 13 },
  { rank: 15, name: 'Atalanta BC',          w: 4, d: 1, l: 3, pts: 13 },
  { rank: 16, name: 'Bayer Leverkusen',     w: 3, d: 3, l: 2, pts: 12 },
  { rank: 17, name: 'Borussia Dortmund',    w: 3, d: 2, l: 3, pts: 11 },
  { rank: 18, name: 'Olympiacos',           w: 3, d: 2, l: 3, pts: 11 },
  { rank: 19, name: 'PSV Eindhoven',        w: 2, d: 2, l: 4, pts:  8 },
  { rank: 20, name: 'Athletic Bilbao',      w: 2, d: 2, l: 4, pts:  8 },
  { rank: 21, name: 'SSC Napoli',           w: 2, d: 2, l: 4, pts:  8 },
  { rank: 22, name: 'SL Benfica',           w: 3, d: 0, l: 5, pts:  9 },
  { rank: 23, name: 'Olympique Marseille',  w: 3, d: 0, l: 5, pts:  9 },
  { rank: 24, name: 'Ajax Amsterdam',       w: 2, d: 0, l: 6, pts:  6 },
];

// ============================================
// 5. FUNCIÓN PARA CONSTRUIR TABLAS
// ============================================
function buildTable(data, tbodyId, highlightName) {
  var tbody = document.getElementById(tbodyId);
  if (!tbody) return;

  tbody.innerHTML = ''; // limpiar si existe

  data.forEach(function (row) {
    var pj = row.w + row.d + row.l;
    var isRM = (row.name === highlightName);

    var tr = document.createElement('tr');
    if (isRM) tr.classList.add('rm-row');

    // Nombre con ícono del RM
    var clubLabel = isRM ? '⭐ ' + row.name : row.name;

    tr.innerHTML =
      '<td><span class="rank-num">' + row.rank + '</span></td>' +
      '<td>' + clubLabel + '</td>' +
      '<td>' + pj + '</td>' +
      '<td>' + row.w + '</td>' +
      '<td>' + row.d + '</td>' +
      '<td>' + row.l + '</td>' +
      '<td class="pts-cell">' + row.pts + '</td>';

    tbody.appendChild(tr);
  });
}

// ============================================
// 6. INICIALIZACIÓN AL CARGAR LA PÁGINA
// ============================================
// ===== AUTENTICACIÓN (registro / login simple, datos en localStorage) =====
function openRegistration() { showAuthModal('register'); }

function showAuthModal(tab) {
  var modal = document.getElementById('auth-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  showAuthTab(tab || 'register');
}

function closeAuthModal() {
  var modal = document.getElementById('auth-modal');
  if (modal) modal.classList.add('hidden');
  clearAuthMessages();
}

function showAuthTab(tab) {
  var regForm = document.getElementById('register-form');
  var loginForm = document.getElementById('login-form');
  var tabReg = document.getElementById('tab-register');
  var tabLogin = document.getElementById('tab-login');
  if (tab === 'login') {
    regForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    tabReg.classList.remove('active');
    tabLogin.classList.add('active');
  } else {
    loginForm.classList.add('hidden');
    regForm.classList.remove('hidden');
    tabLogin.classList.remove('active');
    tabReg.classList.add('active');
  }
  clearAuthMessages();
}

function clearAuthMessages() {
  var r = document.getElementById('reg-msg');
  var l = document.getElementById('login-msg');
  if (r) r.textContent = '';
  if (l) l.textContent = '';
}

function getUsers() {
  try { return JSON.parse(localStorage.getItem('users') || '{}'); }
  catch (e) { return {}; }
}

function saveUsers(users) { localStorage.setItem('users', JSON.stringify(users)); }

function registerUser() {
  var u = (document.getElementById('reg-username')||{}).value || '';
  var p = (document.getElementById('reg-password')||{}).value || '';
  var msg = document.getElementById('reg-msg');
  u = u.trim();
  if (!u || !p) { if (msg) msg.textContent = 'Completa usuario y contraseña.'; return; }
  var users = getUsers();
  if (users[u]) { if (msg) msg.textContent = 'Usuario ya existe. Prueba iniciar sesión.'; return; }
  users[u] = p;
  saveUsers(users);
  localStorage.setItem('sessionUser', u);
  if (msg) msg.textContent = 'Cuenta creada. Sesión iniciada.';
  updateAuthState();
  setTimeout(closeAuthModal, 900);
}

function loginUser() {
  var u = (document.getElementById('login-username')||{}).value || '';
  var p = (document.getElementById('login-password')||{}).value || '';
  var msg = document.getElementById('login-msg');
  u = u.trim();
  if (!u || !p) { if (msg) msg.textContent = 'Completa usuario y contraseña.'; return; }
  var users = getUsers();
  if (users[u] && users[u] === p) {
    localStorage.setItem('sessionUser', u);
    if (msg) msg.textContent = 'Bienvenido, ' + u + '.';
    updateAuthState();
    setTimeout(closeAuthModal, 700);
  } else {
    if (msg) msg.textContent = 'Credenciales incorrectas.';
  }
}

function logoutUser() {
  localStorage.removeItem('sessionUser');
  updateAuthState();
}

function updateAuthState() {
  var btn = document.getElementById('btn-inscribirse');
  var session = localStorage.getItem('sessionUser');
  if (!btn) return;
  if (session) {
    btn.textContent = 'Salir (' + session + ')';
    btn.onclick = logoutUser;
    btn.classList.add('inscribed');
  } else {
    btn.textContent = 'Inscribirse';
    btn.onclick = openRegistration;
    btn.classList.remove('inscribed');
  }
}

document.addEventListener('DOMContentLoaded', function () {
  // Construir tablas
  buildTable(laligaStandings,    'tbody-laliga', 'Real Madrid');
  buildTable(championsStandings, 'tbody-ucl',    'Real Madrid');

  // Asegurar que la sección de inicio esté visible
  showSection('inicio');
  // Actualizar estado de autenticación
  updateAuthState();
});