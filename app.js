// Session & XP State
let user = JSON.parse(localStorage.getItem('study_user') || 'null');
let xp = Number(localStorage.getItem('study_xp') || 0);

function checkAuth() {
  const gate = document.getElementById('authGate');
  const dash = document.getElementById('appDashboard');
  const badge = document.getElementById('userBadge');
  const logoutBtn = document.getElementById('logoutBtn');

  if (user) {
    gate.classList.add('hidden');
    dash.classList.remove('hidden');
    badge.innerText = `${user.name} • ${xp} XP`;
    logoutBtn.classList.remove('hidden');
  } else {
    gate.classList.remove('hidden');
    dash.classList.add('hidden');
    badge.innerText = '';
    logoutBtn.classList.add('hidden');
  }
}

function handleLogin(e) {
  e.preventDefault();
  const name = document.getElementById('studentName').value.trim() || 'Student';
  const email = document.getElementById('studentEmail').value.trim();
  if (!email) return alert('Please enter your email.');
  user = { name, email };
  localStorage.setItem('study_user', JSON.stringify(user));
  checkAuth();
}

function logout() {
  localStorage.removeItem('study_user');
  user = null;
  checkAuth();
}

const DEMO = "Distributed Consensus allows independent servers to agree on a single data value despite network failures.\nVector Embeddings map complex text into numerical space so AI models can retrieve concepts by semantic meaning.\nSpaced Repetition strengthens long-term memory recall by reviewing material right before the forgetting curve drops.";

function loadDemo() {
  document.getElementById('notesBox').value = DEMO;
  synthesize();
}

function setTab(t) {
  ['notes', 'quiz'].forEach(x => {
    document.getElementById('panel-' + x).classList.add('hidden');
    document.getElementById('tab-' + x).classList.remove('active');
  });
  document.getElementById('panel-' + t).classList.remove('hidden');
  document.getElementById('tab-' + t).classList.add('active');
}

function synthesize() {
  const raw = document.getElementById('notesBox').value.trim();
  if (!raw) return alert('Paste lecture notes or tap Try sample notes first.');
  const lines = raw.split(/\.\s+|\n+/).map(s => s.trim()).filter(s => s.length > 10);

  document.getElementById('panel-notes').innerHTML = lines.map((l, i) => {
    const title = l.split(' ').slice(0, 2).join(' ');
    return `<div class="item"><strong>0${i + 1} • ${title}</strong>${l}.</div>`;
  }).join('');

  document.getElementById('panel-quiz').innerHTML = lines.slice(0, 3).map((l, i) => {
    const ans = l.split(' ').slice(0, 2).join(' ');
    const opts = [ans, 'Static Cache', 'Manual Indexing'].sort(() => Math.random() - 0.5);
    return `<div class="item"><p>${i + 1}. Which concept matches: "${l.replace(ans, '______')}"?</p>` +
      opts.map(o => `<button class="opt" onclick="grade(this, ${o === ans})">${o}</button>`).join('') + `</div>`;
  }).join('');

  xp += 25;
  localStorage.setItem('study_xp', xp);
  document.getElementById('userBadge').innerText = `${user.name} • ${xp} XP`;
  document.getElementById('workspace').classList.remove('hidden');
  setTab('notes');
}

function grade(btn, ok) {
  if (btn.parentElement.dataset.done) return;
  btn.parentElement.dataset.done = '1';
  btn.classList.add(ok ? 'ok' : 'no');
  if (ok) {
    xp += 50;
    localStorage.setItem('study_xp', xp);
    document.getElementById('userBadge').innerText = `${user.name} • ${xp} XP`;
  }
}

document.addEventListener('DOMContentLoaded', checkAuth);
