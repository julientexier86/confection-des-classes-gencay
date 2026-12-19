const alertBox = document.getElementById('alert');
const tokenInput = document.getElementById('adminToken');
const messageBox = document.getElementById('messageBox');
const messageInput = document.getElementById('message');

function showAlert(message, type = 'success') {
  const box = document.createElement("div");
  box.className = `alert ${type === "error" ? "error" : (type === "info" ? "info" : "success")}`;
  box.textContent = message;
  alertBox.replaceChildren(box);
  setTimeout(() => { alertBox.innerHTML = ''; }, 4000);
}

async function makeRequest(method, endpoint, body = null) {
  const token = tokenInput.value.trim();
  if (!token) {
    showAlert('⚠️ Saisissez le token administrateur', 'error');
    return null;
  }

  try {
    const options = {
      method,
      headers: { 'X-Admin-Token': token },
    };
    if (body) {
      options.headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(body);
    }
    const res = await fetch(endpoint, options);
    const data = await res.json();
    if (!res.ok) {
      showAlert(`❌ ${data.error || 'Erreur serveur'}`, 'error');
      return null;
    }
    return data;
  } catch (err) {
    showAlert(`❌ Erreur de connexion : ${err.message}`, 'error');
    return null;
  }
}

async function checkStatus() {
  const btn = document.getElementById('refreshBtn');
  btn.disabled = true;
  const data = await makeRequest('GET', '/api/admin/status');
  btn.disabled = false;

  if (!data) return;

  const statusBox = document.getElementById('statusBox');
  const indicator = document.getElementById('statusIndicator');
  const statusText = document.getElementById('statusText');
  const statusDetail = document.getElementById('statusDetail');
  const openBtn = document.getElementById('openBtn');
  const closeBtn = document.getElementById('closeBtn');

  if (data.isOpen) {
    statusBox.classList.add('open');
    statusBox.classList.remove('closed');
    indicator.className = 'status-indicator open';
    statusText.textContent = '✓ Application ouverte';
    statusDetail.textContent = 'Les utilisateurs peuvent accéder à l\'application.';
    openBtn.style.display = 'none';
    closeBtn.style.display = 'block';
    messageBox.classList.remove('visible');
  } else {
    statusBox.classList.add('closed');
    statusBox.classList.remove('open');
    indicator.className = 'status-indicator closed';
    statusText.textContent = '✗ Application fermée';
    const msg = data.message ? `Message : "${data.message}"` : 'Les utilisateurs ne peuvent pas accéder.';
    const time = data.closedAt ? ` (${new Date(data.closedAt).toLocaleString('fr-FR')})` : '';
    statusDetail.textContent = msg + time;
    openBtn.style.display = 'block';
    closeBtn.style.display = 'none';
    messageBox.classList.remove('visible');
  }
}

function toggleMessage() {
  const messageBox = document.getElementById('messageBox');
  messageBox.classList.toggle('visible');
  if (messageBox.classList.contains('visible')) {
    messageInput.focus();
  }
}

async function closeApp() {
  const message = messageInput.value.trim();
  const data = await makeRequest('POST', '/api/admin/close', { message: message || null });
  if (data) {
    showAlert('🔒 Application fermée aux utilisateurs', 'success');
    messageInput.value = '';
    checkStatus();
  }
}

async function openApp() {
  const data = await makeRequest('POST', '/api/admin/open');
  if (data) {
    showAlert('🔓 Application ouverte aux utilisateurs', 'success');
    checkStatus();
  }
}

// Lors du clic sur "Fermer", proposer le message ou fermer directement
document.getElementById('closeBtn')?.addEventListener('click', () => {
  if (messageBox.classList.contains('visible')) {
    closeApp();
  } else {
    toggleMessage();
  }
});

// Purge avec double confirmation
function confirmPurge() {
  const confirmed = confirm(
    '⚠️ ATTENTION !\n\n' +
    'Cette action va SUPPRIMER TOUTES les données :\n' +
    '- Toutes les sessions\n' +
    '- Tous les niveaux et répartitions\n' +
    '- Tous les commentaires et notes\n' +
    '- Tout l\'historique\n\n' +
    'Cette action est IRRÉVERSIBLE.\n\n' +
    'Êtes-vous absolument sûr(e) ?'
  );

  if (!confirmed) return;

  // Deuxième confirmation
  const reconfirmed = confirm(
    '🚨 DERNIÈRE CHANCE !\n\n' +
    'Cliquez sur OK pour VRAIMENT tout supprimer.\n' +
    'Cliquez sur Annuler pour abandonner.'
  );

  if (!reconfirmed) return;

  purgeAllData();
}

async function purgeAllData() {
  const token = tokenInput.value.trim();
  if (!token) {
    showAlert('⚠️ Saisissez le token administrateur', 'error');
    return;
  }

  try {
    const res = await fetch('/api/admin/purge', {
      method: 'POST',
      headers: {
        'X-Admin-Token': token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ confirm: 'PURGE_ALL_DATA' }),
    });

    const data = await res.json();

    if (!res.ok) {
      showAlert(`❌ ${data.error || 'Erreur lors de la suppression'}`, 'error');
      return;
    }

    showAlert('✅ Toutes les données ont été supprimées. La page va recharger...', 'success');
    setTimeout(() => {
      window.location.reload();
    }, 2000);
  } catch (err) {
    showAlert(`❌ Erreur : ${err.message}`, 'error');
  }
}

document.getElementById('refreshBtn')?.addEventListener('click', checkStatus);
document.getElementById('openBtn')?.addEventListener('click', openApp);
document.getElementById('purgeBtn')?.addEventListener('click', confirmPurge);

// Au chargement
checkStatus();
